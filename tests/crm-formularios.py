import asyncio, json, re
from pathlib import Path
from playwright.async_api import async_playwright, expect

ROOT = Path('/tmp/browser/crm-formularios')
ROOT.mkdir(parents=True, exist_ok=True)
expect.set_options(timeout=15000)

async def main():
 async with async_playwright() as p:
  browser = await p.chromium.launch(headless=True)
  for scenario in ['contacto-vacio', 'contacto-productos', 'checkout-domicilio', 'checkout-sucursal', 'contacto-error', 'checkout-error']:
   context = await browser.new_context(viewport={'width':1280,'height':1800})
   await context.route('**googletagmanager.com/**', lambda r: r.abort())
   posts=[]
   fail_save = scenario.endswith('error')
   async def db(route):
    if '/rest/v1/catalogo_productos' in route.request.url:
     await route.fulfill(status=200, content_type='application/json', body='[]')
    elif '/rest/v1/solicitudes' in route.request.url and route.request.method=='POST':
     posts.append(route.request.post_data_json)
     await route.fulfill(status=400 if fail_save else 201, content_type='application/json', body=json.dumps({'message':'Fallo de prueba'} if fail_save else {}))
    else: await route.continue_()
   await context.route('**/rest/v1/**',db)
   await context.add_init_script('''
    window.crmCalls = [];
    const originalFetch = window.fetch.bind(window);
    window.fetch = (url, options) => {
      if (String(url).startsWith('https://script.google.com/macros/')) {
        window.crmCalls.push({url:String(url), options, payload:JSON.parse(options.body)});
        if (window.location.pathname.includes('checkout')) return new Promise(() => {});
        return Promise.reject(new Error('CRM no disponible (prueba)'));
      }
      return originalFetch(url, options);
    };
   ''')
   page = await context.new_page()
   errors=[]
   page.on('pageerror', lambda e: errors.append(str(e)))
   try:
    checkout = scenario.startswith('checkout')
    has_products = checkout or scenario=='contacto-productos'
    if has_products:
     await page.goto('http://localhost:8080/catalogo', wait_until='domcontentloaded')
     # Abrir y cerrar el carrito demuestra que los controles ya están hidratados.
     cart = page.get_by_role('button', name='Carrito', exact=True)
     await expect(cart).to_be_visible()
     await cart.click()
     await expect(page.get_by_role('dialog')).to_be_visible()
     await page.get_by_role('button', name='Close', exact=True).click()
     await page.get_by_role('article').filter(has_text='SKU TUB-PVC-04').get_by_role('button',name='Agregar',exact=True).click()
     await expect(page.get_by_role('dialog')).to_be_visible()
     if checkout:
      await page.get_by_role('link',name='Continuar pedido · pago SPEI',exact=True).click()
     else:
      await page.get_by_role('button',name='Close',exact=True).click()
      await page.goto('http://localhost:8080/contacto',wait_until='domcontentloaded')
    else:
     await page.goto('http://localhost:8080/contacto',wait_until='domcontentloaded')
    form = page.locator('form')
    if checkout:
     await page.get_by_label('Nombre completo',exact=True).fill('Prueba CRM')
     await page.get_by_label('Correo electrónico',exact=True).fill('crm@example.com')
     await page.get_by_label('Teléfono / WhatsApp',exact=True).fill('2220000000')
     if scenario=='checkout-sucursal':
      await page.get_by_role('radio',name=re.compile('Recoger en sucursal')).click()
     else:
      await page.get_by_label('Calle y número',exact=True).fill('Calle de Prueba 123')
      await page.get_by_label('Colonia',exact=True).fill('Centro')
      await page.get_by_label('Código postal',exact=True).fill('72000')
     await expect(form.locator('input[name="sitio_web"]')).to_be_hidden()
     await page.get_by_role('button',name=re.compile('^Enviar pedido ·')).click()
    else:
     await page.get_by_label('Nombre *',exact=True).fill('Prueba CRM')
     await page.get_by_label('Teléfono *',exact=True).fill('2220000000')
     await page.get_by_label('Correo *',exact=True).fill('crm@example.com')
     await page.get_by_label('Detalle de tu pedido *',exact=True).fill('Solicitud de prueba del CRM')
     await expect(form.locator('input[name="sitio_web"]')).to_be_hidden()
     await page.get_by_role('button',name='Enviar solicitud',exact=True).click()
    if fail_save:
     await expect(page.get_by_text('No pudimos registrar tu pedido' if checkout else 'No pudimos enviar tu solicitud',exact=True)).to_be_visible()
     assert await page.evaluate('window.crmCalls.length') == 0
    else:
     await expect(page.get_by_role('heading',name='¡Pedido confirmado!',exact=True) if checkout else page.get_by_text(re.compile('Solicitud recibida con folio'))).to_be_visible()
     calls = await page.evaluate('window.crmCalls')
     assert len(calls)==1
     data=calls[0]['payload']; options=calls[0]['options']
     assert options['mode']=='no-cors' and options['keepalive']==True and options['headers']=={'Content-Type':'text/plain'}
     assert re.fullmatch('AFP-[A-Z0-9]{8}' if checkout else '[A-Z0-9]{8}',data['folio'])
     await expect(page.get_by_text(data['folio'],exact=True)).to_be_visible()
     assert data['tipo']==('pedido' if checkout else 'cotizacion')
     assert data['origen']==('gcf.mx/checkout' if checkout else 'gcf.mx/contacto')
     assert data['nombre']==posts[0]['nombre'] and data['mensaje']==posts[0]['mensaje']
     assert data['telefono']=='2220000000' and data['email']=='crm@example.com' and data['empresa']=='' and data['sitio_web']==''
     assert data['productos']==('1 x Tubo sanitario PVC 4" x 6 m (TUB-PVC-04) — $389.00' if has_products else '')
     assert data['total']==('$389.00' if has_products else '')
     assert data['entrega']==('Recolección en sucursal' if scenario=='checkout-sucursal' else 'Domicilio: Calle de Prueba 123, Centro, 72000' if checkout else '')
     # Datos originales conservados: no agregar folio ni honeypot a solicitudes.
     assert 'folio' not in posts[0] and 'sitio_web' not in posts[0]
    assert len(posts)==1 and not errors, errors
    print('OK:',scenario,'(guardado y CRM simulados, sin enviar datos externos)')
   except Exception:
    print('FAILED:',scenario,page.url)
    print(await page.locator('body').aria_snapshot())
    await page.screenshot(path=str(ROOT/'failure.png'))
    raise
   finally: await context.close()
  await browser.close()
asyncio.run(main())
