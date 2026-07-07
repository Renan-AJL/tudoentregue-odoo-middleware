// ============================================================
// src/config/env.js — Validacao e centralizacao das env vars
// Todas as vars sao opcionais no startup (warn apenas).
// O health check retorna 503 se servicos criticos nao estao configurados.
// ============================================================

const optional = (key, fallback) => process.env[key] || fallback;

// Helper que avisa mas nao crasha
const softRequired = (key) => {
  const val = process.env[key];
  if (!val) {
    console.warn(`[CONFIG] ${key} nao definida — funcionalidade associada ficara indisponivel`);
  }
  return val || '';
};

module.exports = {
  // Server
  port: optional('PORT', '3000'),
  nodeEnv: optional('NODE_ENV', 'production'),
  apiSecretKey: optional('API_SECRET_KEY', ''),

  // TudoEntregue
  te: {
    baseUrl: softRequired('TE_API_BASE_URL') || 'https://api.tudoentregue.com.br',
    appKey: softRequired('TE_APPKEY'),
    requesterKey: softRequired('TE_REQUESTER_KEY'),
    pageSize: parseInt(optional('TE_PAGE_SIZE', '50'), 10),
    pageIntervalMs: parseInt(optional('TE_PAGE_INTERVAL_MS', '5000'), 10),
    maxEmptyPages: parseInt(optional('TE_MAX_EMPTY_PAGES', '10'), 10),
  },

  // ODOO
  odoo: {
    baseUrl: softRequired('ODOO_BASE_URL'),
    db: softRequired('ODOO_DB_NAME'),
    apiKey: softRequired('ODOO_API_KEY'),
  },

  // Redis (opcional — fila Bull)
  redisUrl: optional('REDIS_URL', null),

  isDev: optional('NODE_ENV', 'production') !== 'production',
  isTeConfigured: !!(process.env.TE_APPKEY && process.env.TE_REQUESTER_KEY),
  isOdooConfigured: !!(process.env.ODOO_BASE_URL && process.env.ODOO_DB_NAME && process.env.ODOO_API_KEY),
};