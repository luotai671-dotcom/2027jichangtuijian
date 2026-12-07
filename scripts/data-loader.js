'use strict';

const fs = require('fs');
const path = require('path');

const dataDir = path.join(hexo.base_dir, 'src', 'data');

function loadJson(fileName) {
  const filePath = path.join(dataDir, fileName);
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    hexo.log.warn(`[data-loader] Failed to read ${fileName}: ${err.message}`);
    return {};
  }
}

function loadRaw(fileName) {
  const filePath = path.join(dataDir, fileName);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '{}';
}

hexo.extend.filter.register('before_generate', function () {
  hexo.locals.set('servicesData', loadJson('services.json'));
  hexo.locals.set('keywordsData', loadJson('keywords.json'));
  hexo.locals.set('plansData', loadJson('plans.json'));
  hexo.locals.set('clientsData', loadJson('clients.json'));
  hexo.locals.set('riskIntelData', loadJson('risk-intel.json'));
});

hexo.extend.generator.register('json_data_assets', function () {
  const redirectsPath = path.join(hexo.base_dir, 'source', '_redirects');
  const redirectsRaw = fs.existsSync(redirectsPath) ? fs.readFileSync(redirectsPath, 'utf8') : '';
  return [
    { path: '_redirects', data: redirectsRaw },
    { path: 'data/services.json', data: loadRaw('services.json') },
    { path: 'data/keywords.json', data: loadRaw('keywords.json') },
    { path: 'data/plans.json', data: loadRaw('plans.json') },
    { path: 'data/clients.json', data: loadRaw('clients.json') },
    { path: 'data/risk-intel.json', data: loadRaw('risk-intel.json') }
  ];
});

hexo.extend.injector.register('head_end', function () {
  const servicesData = loadJson('services.json');
  const safeServices = (servicesData.services || []).map((s) => {
    const copy = Object.assign({}, s);
    delete copy.url;
    return copy;
  });
  const safeServicesData = Object.assign({}, servicesData, { services: safeServices });
  const plansData = loadJson('plans.json');
  const clientsData = loadJson('clients.json');
  return `<script>window.__SERVICES_DATA__ = ${JSON.stringify(safeServicesData)};window.__PLANS_DATA__ = ${JSON.stringify(plansData)};window.__CLIENTS_DATA__ = ${JSON.stringify(clientsData)};</script>`;
}, 'default');
