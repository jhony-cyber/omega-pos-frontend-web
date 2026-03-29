const STORAGE_KEY = 'omega_pos_mvp_v4';
const MAX_LOGS = 250;
const MAX_MOVEMENTS = 300;

const templates = {
  restaurante: [
    { name: 'Gallo pinto con huevo', category: 'Comida', price: 95, cost: 48, stock: 25, minStock: 5 },
    { name: 'Pollo a la plancha', category: 'Comida', price: 180, cost: 92, stock: 20, minStock: 4 },
    { name: 'Refresco natural', category: 'Bebidas', price: 55, cost: 20, stock: 30, minStock: 8 },
    { name: 'Cafe', category: 'Bebidas', price: 35, cost: 10, stock: 40, minStock: 10 }
  ],
  bar: [
    { name: 'Cerveza nacional', category: 'Bebidas', price: 45, cost: 28, stock: 60, minStock: 12 },
    { name: 'Ron nacional', category: 'Licores', price: 70, cost: 42, stock: 20, minStock: 4 },
    { name: 'Hielo', category: 'Insumos', price: 15, cost: 5, stock: 50, minStock: 12 },
    { name: 'Boquitas', category: 'Snacks', price: 30, cost: 12, stock: 25, minStock: 6 }
  ],
  'bar-restaurante': [
    { name: 'Alitas BBQ', category: 'Comida', price: 220, cost: 110, stock: 18, minStock: 4 },
    { name: 'Mojito', category: 'Bebidas', price: 130, cost: 52, stock: 24, minStock: 6 },
    { name: 'Hamburguesa clasica', category: 'Comida', price: 195, cost: 96, stock: 22, minStock: 5 },
    { name: 'Cerveza premium', category: 'Bebidas', price: 65, cost: 38, stock: 40, minStock: 8 }
  ],
  ferreteria: [
    { name: 'Cemento 42.5 kg', category: 'Construccion', price: 420, cost: 360, stock: 35, minStock: 10 },
    { name: 'Martillo', category: 'Herramientas', price: 180, cost: 110, stock: 16, minStock: 4 },
    { name: 'Tubo PVC 1/2', category: 'Fontaneria', price: 95, cost: 62, stock: 40, minStock: 10 },
    { name: 'Cable THHN metro', category: 'Electricidad', price: 24, cost: 15, stock: 180, minStock: 40 }
  ],
  'mini-market': [
    { name: 'Arroz 1 lb', category: 'Abarrotes', price: 28, cost: 22, stock: 45, minStock: 12 },
    { name: 'Aceite 900 ml', category: 'Abarrotes', price: 95, cost: 76, stock: 22, minStock: 6 },
    { name: 'Gaseosa 2L', category: 'Bebidas', price: 62, cost: 47, stock: 28, minStock: 8 },
    { name: 'Jabon de lavar', category: 'Limpieza', price: 30, cost: 22, stock: 25, minStock: 6 }
  ],
  pulperia: [
    { name: 'Tortillitas', category: 'Snacks', price: 18, cost: 11, stock: 35, minStock: 8 },
    { name: 'Cafe soluble pequeno', category: 'Abarrotes', price: 25, cost: 18, stock: 18, minStock: 5 },
    { name: 'Recarga celular', category: 'Servicios', price: 50, cost: 47, stock: 999, minStock: 0 },
    { name: 'Galletas', category: 'Snacks', price: 12, cost: 7, stock: 32, minStock: 8 }
  ],
  farmacia: [
    { name: 'Paracetamol 500mg', category: 'Analgesicos', price: 35, cost: 18, stock: 60, minStock: 12 },
    { name: 'Jarabe para tos', category: 'Respiratorio', price: 120, cost: 70, stock: 24, minStock: 6 },
    { name: 'Suero oral', category: 'Hidratacion', price: 28, cost: 12, stock: 40, minStock: 10 },
    { name: 'Algodon', category: 'Cuidado personal', price: 22, cost: 10, stock: 35, minStock: 8 }
  ]
};

const businessTypeOptions = [
  { value: 'restaurante', label: 'Restaurante' },
  { value: 'bar', label: 'Bar' },
  { value: 'bar-restaurante', label: 'Bar y restaurante' },
  { value: 'ferreteria', label: 'Ferreteria' },
  { value: 'mini-market', label: 'Mini-market' },
  { value: 'pulperia', label: 'Pulperia' },
  { value: 'farmacia', label: 'Farmacia' }
];

const defaultCustomer = () => ({
  id: 'walkin',
  name: 'Consumidor final',
  phone: '',
  email: '',
  address: '',
  notes: '',
  creditLimit: 0,
  points: 0,
  balance: 0,
  isDefault: true
});

const defaultUser = () => ({
  id: 'admin-user',
  name: 'Programador',
  role: 'programador',
  pin: '1234'
});

const defaultState = {
  appSettings: {
    platformBrand: 'Grupo Omega',
    platformName: 'Omega POS',
    platformTagline: 'Plataforma POS para negocios.',
    showPlatformBrand: true,
    demoMode: true,
    backupEnabled: true,
    backupIntervalHours: 12,
    autoLockMinutes: 15,
    lastBackupAt: '',
    offlineMode: false,
    cloud: {
      baseUrl: 'http://127.0.0.1:4307',
      email: '',
      token: '',
      enabled: false,
      userName: '',
      userEmail: '',
      tenantId: '',
      branchId: '',
      connectedAt: '',
      lastSyncAt: '',
      lastError: ''
    }
  },
  settings: {
    businessName: 'Mi Negocio',
    businessType: 'mini-market',
    customBusinessTypes: [],
    restaurantTables: [],
    currencyCode: 'NIO',
    currencyLocale: 'es-NI',
    taxRate: 15,
    slogan: 'Sistema adaptable para negocios pequenos en Nicaragua.',
    phone: '',
    address: 'Granada, Nicaragua',
    receiptFooter: 'Gracias por su compra.',
    accentColor: '#1c6b4a',
    logoDataUrl: '',
    activeUserId: 'admin-user',
    lastTicketSaleId: '',
    fiscalEnabled: false,
    fiscalCountry: 'NI',
    fiscalId: '',
    fiscalSeries: '',
    fiscalResolution: '',
    fiscalNote: '',
    lotTrackingEnabled: false
  },
  tenants: {},
  stores: {},
  activeTenantId: '',
  activeBranchId: '',
  backups: [],
  syncQueue: [],
  counters: {
    sale: 0,
    purchase: 0,
    hold: 0,
    return: 0,
    shift: 0
  },
  products: [],
  sales: [],
  cart: [],
  customers: [defaultCustomer()],
  suppliers: [],
  purchases: [],
  returns: [],
  users: [defaultUser()],
  holds: [],
  logs: [],
  stockMovements: [],
  shifts: [],
  receivablePayments: [],
  payablePayments: [],
  cashMovements: []
};

const STORE_KEYS = [
  'settings',
  'counters',
  'products',
  'sales',
  'cart',
  'customers',
  'suppliers',
  'purchases',
  'returns',
  'users',
  'holds',
  'logs',
  'stockMovements',
  'shifts',
  'receivablePayments',
  'payablePayments',
  'cashMovements'
];

let state = loadState();
let currencyFormatterCache = null;
let currencyFormatterLocale = '';
let currencyFormatterCode = '';

const elements = {
  navButtons: document.querySelectorAll('.nav-btn'),
  views: document.querySelectorAll('.view'),
  businessNameLabel: document.getElementById('business-name-label'),
  businessTypeLabel: document.getElementById('business-type-label'),
  businessPhoneLabel: document.getElementById('business-phone-label'),
  businessAddressLabel: document.getElementById('business-address-label'),
  sidebarSlogan: document.getElementById('sidebar-slogan'),
  sidebarLogo: document.getElementById('sidebar-logo'),
  sidebarLogoFallback: document.getElementById('sidebar-logo-fallback'),
  platformBrand: document.getElementById('platform-brand'),
  platformName: document.getElementById('platform-name'),
  platformTagline: document.getElementById('platform-tagline'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  heroBusinessType: document.getElementById('hero-business-type'),
  heroCompanyTag: document.getElementById('hero-company-tag'),
  heroTaxTag: document.getElementById('hero-tax-tag'),
  heroUserTag: document.getElementById('hero-user-tag'),
  heroBranchTag: document.getElementById('hero-branch-tag'),
  salesToday: document.getElementById('sales-today'),
  salesMonth: document.getElementById('sales-month'),
  profitToday: document.getElementById('profit-today'),
  receivablesTotal: document.getElementById('receivables-total'),
  payablesTotal: document.getElementById('payables-total'),
  lowStockCount: document.getElementById('low-stock-count'),
  lowStockList: document.getElementById('low-stock-list'),
  recentSalesList: document.getElementById('recent-sales-list'),
  topSellersList: document.getElementById('top-sellers-list'),
  shiftStatusPanel: document.getElementById('shift-status-panel'),
  systemHealthList: document.getElementById('system-health-list'),
  cloudReadinessList: document.getElementById('cloud-readiness-list'),
  moduleStatusList: document.getElementById('module-status-list'),
  catalogGrid: document.getElementById('catalog-grid'),
  catalogTemplate: document.getElementById('catalog-item-template'),
  barcodeInput: document.getElementById('barcode-input'),
  productSearch: document.getElementById('product-search'),
  cartList: document.getElementById('cart-list'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartLineDiscount: document.getElementById('cart-line-discount'),
  cartDiscount: document.getElementById('cart-discount'),
  cartTax: document.getElementById('cart-tax'),
  cartTotal: document.getElementById('cart-total'),
  customerSelect: document.getElementById('customer-select'),
  sellerSelect: document.getElementById('seller-select'),
  saleMode: document.getElementById('sale-mode'),
  paymentMethod: document.getElementById('payment-method'),
  mixedMethod: document.getElementById('mixed-method'),
  mixedAmount: document.getElementById('mixed-amount'),
  discountType: document.getElementById('discount-type'),
  discountValue: document.getElementById('discount-value'),
  cashReceived: document.getElementById('cash-received'),
  changeDue: document.getElementById('change-due'),
  customerName: document.getElementById('customer-name'),
  tableNumber: document.getElementById('table-number'),
  tableOptions: document.getElementById('restaurant-table-options'),
  checkoutBtn: document.getElementById('checkout-btn'),
  saveHoldBtn: document.getElementById('save-hold-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),
  holdsList: document.getElementById('holds-list'),
  customerSearch: document.getElementById('customer-search'),
  customersList: document.getElementById('customers-list'),
  customerForm: document.getElementById('customer-form'),
  customerId: document.getElementById('customer-id'),
  customerNameField: document.getElementById('customer-name-field'),
  customerPhoneField: document.getElementById('customer-phone-field'),
  customerEmailField: document.getElementById('customer-email-field'),
  customerAddressField: document.getElementById('customer-address-field'),
  customerNotesField: document.getElementById('customer-notes-field'),
  customerCreditLimitField: document.getElementById('customer-credit-limit-field'),
  resetCustomerForm: document.getElementById('reset-customer-form'),
  receivablesList: document.getElementById('receivables-list'),
  supplierSearch: document.getElementById('supplier-search'),
  suppliersList: document.getElementById('suppliers-list'),
  supplierForm: document.getElementById('supplier-form'),
  supplierId: document.getElementById('supplier-id'),
  supplierNameField: document.getElementById('supplier-name-field'),
  supplierContactField: document.getElementById('supplier-contact-field'),
  supplierPhoneField: document.getElementById('supplier-phone-field'),
  supplierAddressField: document.getElementById('supplier-address-field'),
  resetSupplierForm: document.getElementById('reset-supplier-form'),
  purchaseForm: document.getElementById('purchase-form'),
  purchaseSupplierSelect: document.getElementById('purchase-supplier-select'),
  purchaseProductSelect: document.getElementById('purchase-product-select'),
  purchaseQuantity: document.getElementById('purchase-quantity'),
  purchaseCost: document.getElementById('purchase-cost'),
  purchasePaymentType: document.getElementById('purchase-payment-type'),
  purchaseNote: document.getElementById('purchase-note'),
  payablesList: document.getElementById('payables-list'),
  purchasesHistory: document.getElementById('purchases-history'),
  inventorySearch: document.getElementById('inventory-search'),
  inventoryTable: document.getElementById('inventory-table'),
  productForm: document.getElementById('product-form'),
  productId: document.getElementById('product-id'),
  productName: document.getElementById('product-name'),
  productCategory: document.getElementById('product-category'),
  productBarcode: document.getElementById('product-barcode'),
  productSku: document.getElementById('product-sku'),
  productUnit: document.getElementById('product-unit'),
  productLot: document.getElementById('product-lot'),
  productExpiry: document.getElementById('product-expiry'),
  productPrice: document.getElementById('product-price'),
  productCost: document.getElementById('product-cost'),
  productStock: document.getElementById('product-stock'),
  productMinStock: document.getElementById('product-min-stock'),
  resetProductForm: document.getElementById('reset-product-form'),
  reportSummary: document.getElementById('report-summary'),
  salesFilterStart: document.getElementById('sales-filter-start'),
  salesFilterEnd: document.getElementById('sales-filter-end'),
  salesFilterMonth: document.getElementById('sales-filter-month'),
  salesHistory: document.getElementById('sales-history'),
  returnsHistory: document.getElementById('returns-history'),
  salesByMethod: document.getElementById('sales-by-method'),
  salesBySeller: document.getElementById('sales-by-seller'),
  salesByHour: document.getElementById('sales-by-hour'),
  salesByCategory: document.getElementById('sales-by-category'),
  stockMovementsHistory: document.getElementById('stock-movements-history'),
  logsHistory: document.getElementById('logs-history'),
  settingsForm: document.getElementById('settings-form'),
  platformForm: document.getElementById('platform-form'),
  businessName: document.getElementById('business-name'),
  businessType: document.getElementById('business-type'),
  businessTypeCustom: document.getElementById('business-type-custom'),
  addBusinessTypeBtn: document.getElementById('add-business-type-btn'),
  restaurantTablesWrapper: document.getElementById('restaurant-tables-wrapper'),
  restaurantTables: document.getElementById('restaurant-tables'),
  businessSlogan: document.getElementById('business-slogan'),
  businessPhone: document.getElementById('business-phone'),
  businessAddress: document.getElementById('business-address'),
  currencyCode: document.getElementById('currency-code'),
  currencyLocale: document.getElementById('currency-locale'),
  demoMode: document.getElementById('demo-mode'),
  platformBrandInput: document.getElementById('platform-brand-input'),
  platformNameInput: document.getElementById('platform-name-input'),
  platformTaglineInput: document.getElementById('platform-tagline-input'),
  showPlatformBrand: document.getElementById('show-platform-brand'),
  backupEnabled: document.getElementById('backup-enabled'),
  backupInterval: document.getElementById('backup-interval'),
  cloudForm: document.getElementById('cloud-form'),
  cloudBaseUrl: document.getElementById('cloud-base-url'),
  cloudEmail: document.getElementById('cloud-email'),
  cloudPassword: document.getElementById('cloud-password'),
  cloudConnectBtn: document.getElementById('cloud-connect-btn'),
  cloudRefreshBtn: document.getElementById('cloud-refresh-btn'),
  cloudSaveBtn: document.getElementById('cloud-save-btn'),
  cloudCreateTenantBtn: document.getElementById('cloud-create-tenant-btn'),
  cloudDisconnectBtn: document.getElementById('cloud-disconnect-btn'),
  cloudConnectionStatus: document.getElementById('cloud-connection-status'),
  createBackupBtn: document.getElementById('create-backup-btn'),
  backupList: document.getElementById('backup-list'),
  offlineMode: document.getElementById('offline-mode'),
  syncNowBtn: document.getElementById('sync-now-btn'),
  syncStatusLabel: document.getElementById('sync-status-label'),
  syncQueueList: document.getElementById('sync-queue-list'),
  autoLockMinutes: document.getElementById('auto-lock-minutes'),
  tenantSelect: document.getElementById('tenant-select'),
  tenantNameInput: document.getElementById('tenant-name'),
  addTenantBtn: document.getElementById('add-tenant-btn'),
  branchSelect: document.getElementById('branch-select'),
  branchNameInput: document.getElementById('branch-name'),
  addBranchBtn: document.getElementById('add-branch-btn'),
  fiscalEnabled: document.getElementById('fiscal-enabled'),
  fiscalCountry: document.getElementById('fiscal-country'),
  fiscalId: document.getElementById('fiscal-id'),
  fiscalSeries: document.getElementById('fiscal-series'),
  fiscalResolution: document.getElementById('fiscal-resolution'),
  fiscalNote: document.getElementById('fiscal-note'),
  lotTrackingEnabled: document.getElementById('lot-tracking-enabled'),
  taxRate: document.getElementById('tax-rate'),
  accentColor: document.getElementById('accent-color'),
  receiptFooter: document.getElementById('receipt-footer'),
  logoInput: document.getElementById('logo-input'),
  removeLogoBtn: document.getElementById('remove-logo-btn'),
  settingsLogoPreview: document.getElementById('settings-logo-preview'),
  settingsLogoFallback: document.getElementById('settings-logo-fallback'),
  userForm: document.getElementById('user-form'),
  userId: document.getElementById('user-id'),
  userNameField: document.getElementById('user-name-field'),
  userRoleField: document.getElementById('user-role-field'),
  userPinField: document.getElementById('user-pin-field'),
  resetUserForm: document.getElementById('reset-user-form'),
  activeUserSelect: document.getElementById('active-user-select'),
  sidebarBranchSwitchWrap: document.getElementById('sidebar-branch-switch-wrap'),
  sidebarBranchSwitch: document.getElementById('sidebar-branch-switch'),
  usersList: document.getElementById('users-list'),
  sessionStatus: document.getElementById('session-status'),
  lockSessionBtn: document.getElementById('lock-session-btn'),
  sessionLockOverlay: document.getElementById('session-lock-overlay'),
  sessionLockMessage: document.getElementById('session-lock-message'),
  sessionLockUser: document.getElementById('session-lock-user'),
  unlockPinInput: document.getElementById('unlock-pin-input'),
  unlockSessionBtn: document.getElementById('unlock-session-btn'),
  clearUnlockPinBtn: document.getElementById('clear-unlock-pin-btn'),
  seedTemplateBtn: document.getElementById('seed-template-btn'),
  openShiftBtn: document.getElementById('open-shift-btn'),
  closeShiftBtn: document.getElementById('close-shift-btn'),
  printClosureBtn: document.getElementById('print-closure-btn'),
  cashInBtn: document.getElementById('cash-in-btn'),
  cashOutBtn: document.getElementById('cash-out-btn'),
  printLastTicketBtn: document.getElementById('print-last-ticket-btn'),
  exportSalesCsvBtn: document.getElementById('export-sales-csv-btn'),
  exportPurchasesCsvBtn: document.getElementById('export-purchases-csv-btn'),
  exportDataBtn: document.getElementById('export-data-btn'),
  importDataInput: document.getElementById('import-data-input'),
  resetAppBtn: document.getElementById('reset-app-btn'),
  appDialogOverlay: document.getElementById('app-dialog-overlay'),
  appDialogEyebrow: document.getElementById('app-dialog-eyebrow'),
  appDialogTitle: document.getElementById('app-dialog-title'),
  appDialogBody: document.getElementById('app-dialog-body'),
  appDialogInputWrap: document.getElementById('app-dialog-input-wrap'),
  appDialogInput: document.getElementById('app-dialog-input'),
  appDialogCancelBtn: document.getElementById('app-dialog-cancel-btn'),
  appDialogConfirmBtn: document.getElementById('app-dialog-confirm-btn'),
  appDialogCloseBtn: document.getElementById('app-dialog-close-btn')
};

bootstrap();

function bootstrap() {
  ensureBaseRecords();
  if (!state.products.length) state.products = cloneTemplateProducts(state.settings.businessType);
  bindEvents();
  bindAppDialog();
  persist({ skipCloud: true });
  restoreCloudSessionFromStorage();
}

function ensureBaseRecords() {
  const base = deepClone(defaultState);
  ensureTenantState();
  state.appSettings = { ...base.appSettings, ...(state.appSettings || {}) };
  state.appSettings.showPlatformBrand = state.appSettings.showPlatformBrand !== undefined ? Boolean(state.appSettings.showPlatformBrand) : base.appSettings.showPlatformBrand;
  state.appSettings.demoMode = state.appSettings.demoMode !== undefined ? Boolean(state.appSettings.demoMode) : base.appSettings.demoMode;
  state.appSettings.backupEnabled = state.appSettings.backupEnabled !== undefined ? Boolean(state.appSettings.backupEnabled) : base.appSettings.backupEnabled;
  state.appSettings.backupIntervalHours = Math.max(1, Math.round(safeNumber(state.appSettings.backupIntervalHours || base.appSettings.backupIntervalHours)));
  state.appSettings.autoLockMinutes = Math.max(0, Math.round(safeNumber(state.appSettings.autoLockMinutes ?? base.appSettings.autoLockMinutes)));
  state.appSettings.offlineMode = state.appSettings.offlineMode !== undefined ? Boolean(state.appSettings.offlineMode) : base.appSettings.offlineMode;
  state.appSettings.cloud = {
    ...deepClone(base.appSettings.cloud),
    ...(state.appSettings.cloud && typeof state.appSettings.cloud === 'object' ? state.appSettings.cloud : {})
  };
  state.appSettings.cloud.baseUrl = normalizeCloudBaseUrl(state.appSettings.cloud.baseUrl || base.appSettings.cloud.baseUrl);
  state.appSettings.cloud.email = String(state.appSettings.cloud.email || '').trim().toLowerCase();
  state.appSettings.cloud.token = String(state.appSettings.cloud.token || '').trim();
  state.appSettings.cloud.enabled = Boolean(state.appSettings.cloud.enabled && state.appSettings.cloud.token && state.appSettings.cloud.baseUrl);
  state.appSettings.cloud.userName = String(state.appSettings.cloud.userName || '').trim();
  state.appSettings.cloud.userEmail = String(state.appSettings.cloud.userEmail || '').trim().toLowerCase();
  state.appSettings.cloud.tenantId = String(state.appSettings.cloud.tenantId || '').trim();
  state.appSettings.cloud.branchId = String(state.appSettings.cloud.branchId || '').trim();
  state.appSettings.cloud.connectedAt = String(state.appSettings.cloud.connectedAt || '').trim();
  state.appSettings.cloud.lastSyncAt = String(state.appSettings.cloud.lastSyncAt || '').trim();
  state.appSettings.cloud.lastError = String(state.appSettings.cloud.lastError || '').trim();
  state.settings = { ...base.settings, ...(state.settings || {}) };
  state.settings.customBusinessTypes = Array.isArray(state.settings.customBusinessTypes)
    ? state.settings.customBusinessTypes
    : [];
  state.settings.currencyCode = state.settings.currencyCode || base.settings.currencyCode;
  state.settings.currencyLocale = state.settings.currencyLocale || base.settings.currencyLocale;
  state.settings.fiscalEnabled = state.settings.fiscalEnabled !== undefined ? Boolean(state.settings.fiscalEnabled) : base.settings.fiscalEnabled;
  state.settings.fiscalCountry = state.settings.fiscalCountry || base.settings.fiscalCountry;
  state.settings.fiscalId = state.settings.fiscalId || '';
  state.settings.fiscalSeries = state.settings.fiscalSeries || '';
  state.settings.fiscalResolution = state.settings.fiscalResolution || '';
  state.settings.fiscalNote = state.settings.fiscalNote || '';
  state.settings.lotTrackingEnabled = state.settings.lotTrackingEnabled !== undefined ? Boolean(state.settings.lotTrackingEnabled) : base.settings.lotTrackingEnabled;
  state.settings.businessType = resolveBusinessTypeValue(state.settings.businessType || base.settings.businessType);
  const normalizedType = normalizeBusinessType(state.settings.businessType);
  if (normalizedType) {
    const baseMatch = businessTypeOptions.find((option) => normalizeBusinessType(option.value) === normalizedType);
    const customMatch = state.settings.customBusinessTypes.find((entry) => normalizeBusinessType(entry) === normalizedType);
    if (baseMatch) state.settings.businessType = baseMatch.value;
    if (customMatch) state.settings.businessType = customMatch;
    if (!baseMatch && !customMatch) state.settings.customBusinessTypes.push(state.settings.businessType);
  }
  state.counters = { ...base.counters, ...(state.counters || {}) };
  state.products = Array.isArray(state.products) ? state.products : [];
  state.sales = Array.isArray(state.sales) ? state.sales : [];
  state.cart = Array.isArray(state.cart) ? state.cart : [];
  state.customers = Array.isArray(state.customers) ? state.customers : [];
  state.suppliers = Array.isArray(state.suppliers) ? state.suppliers : [];
  state.purchases = Array.isArray(state.purchases) ? state.purchases : [];
  state.returns = Array.isArray(state.returns) ? state.returns : [];
  state.users = Array.isArray(state.users) ? state.users : [];
  state.holds = Array.isArray(state.holds) ? state.holds : [];
  state.logs = Array.isArray(state.logs) ? state.logs : [];
  state.stockMovements = Array.isArray(state.stockMovements) ? state.stockMovements : [];
  state.shifts = Array.isArray(state.shifts) ? state.shifts : [];
  state.receivablePayments = Array.isArray(state.receivablePayments) ? state.receivablePayments : [];
  state.payablePayments = Array.isArray(state.payablePayments) ? state.payablePayments : [];
  state.cashMovements = Array.isArray(state.cashMovements) ? state.cashMovements : [];
  state.backups = Array.isArray(state.backups) ? state.backups : [];
  state.syncQueue = Array.isArray(state.syncQueue) ? state.syncQueue : [];

  if (!state.customers.some((customer) => customer.id === 'walkin')) state.customers.unshift(defaultCustomer());
  if (!state.users.length) state.users.push(defaultUser());

  state.customers = state.customers.map((customer) => ({
    id: customer.id || uid('customer'),
    name: customer.name || 'Cliente sin nombre',
    phone: customer.phone || '',
    email: customer.email || '',
    address: customer.address || '',
    notes: customer.notes || '',
    creditLimit: safeNumber(customer.creditLimit),
    points: safeNumber(customer.points),
    balance: safeNumber(customer.balance),
    isDefault: Boolean(customer.isDefault)
  }));

  state.suppliers = state.suppliers.map((supplier) => ({
    id: supplier.id || uid('supplier'),
    name: supplier.name || 'Proveedor sin nombre',
    contact: supplier.contact || '',
    phone: supplier.phone || '',
    address: supplier.address || ''
  }));

  state.users = state.users.map((user, index) => {
    const rawPin = user.pin !== undefined && user.pin !== null ? String(user.pin).trim() : '';
    const fallbackPin = index === 0 ? '1234' : '';
    return {
      id: user.id || (index === 0 ? 'admin-user' : uid('user')),
      name: user.name || (index === 0 ? 'Programador' : `Usuario ${index + 1}`),
      role: user.role || (index === 0 ? 'programador' : 'cajero'),
      pin: rawPin || fallbackPin
    };
  });

  if (!state.users.some((user) => user.role === 'programador')) {
    const seedUser = state.users.find((user) => user.id === 'admin-user') || state.users[0];
    if (seedUser) {
      seedUser.role = 'programador';
      if (!seedUser.name || seedUser.name === 'Administrador') seedUser.name = 'Programador';
    }
  }

  state.products = state.products.map((product) => ({
    id: product.id || uid('product'),
    name: product.name || 'Producto',
    category: product.category || 'General',
    barcode: product.barcode || generateBarcode(),
    sku: product.sku || '',
    unit: product.unit || 'unidad',
    lotCode: product.lotCode || '',
    expiryDate: product.expiryDate || '',
    price: safeNumber(product.price),
    cost: safeNumber(product.cost),
    stock: Math.max(0, Math.round(safeNumber(product.stock))),
    minStock: Math.max(0, Math.round(safeNumber(product.minStock || 0)))
  }));

  state.cart = state.cart.map((item) => ({
    id: item.id || uid('cart'),
    productId: item.productId,
    name: item.name || 'Producto',
    barcode: item.barcode || '',
    price: safeNumber(item.price),
    cost: safeNumber(item.cost),
    quantity: Math.max(1, Math.round(safeNumber(item.quantity || 1))),
    lineDiscount: Math.max(0, safeNumber(item.lineDiscount || 0)),
    unit: item.unit || 'unidad'
  }));

  state.sales = state.sales.map((sale) => ({
    ...sale,
    items: Array.isArray(sale.items) ? sale.items : [],
    total: safeNumber(sale.total),
    taxAmount: safeNumber(sale.taxAmount),
    discountAmount: safeNumber(sale.discountAmount),
    lineDiscountAmount: safeNumber(sale.lineDiscountAmount),
    subtotal: safeNumber(sale.subtotal),
    totalCost: safeNumber(sale.totalCost),
    profit: safeNumber(sale.profit),
    pointsEarned: safeNumber(sale.pointsEarned),
    status: sale.status || (sale.returnedAt ? 'returned' : 'completed')
  }));

  state.purchases = state.purchases.map((purchase) => ({
    ...purchase,
    total: safeNumber(purchase.total),
    quantity: Math.max(1, Math.round(safeNumber(purchase.quantity || 1))),
    unitCost: safeNumber(purchase.unitCost),
    balance: safeNumber(purchase.balance),
    status: purchase.status || (safeNumber(purchase.balance) > 0 ? 'pendiente' : 'pagado')
  }));

  state.returns = state.returns.map((entry) => ({
    ...entry,
    amount: safeNumber(entry.amount)
  }));

  state.shifts = state.shifts.map((shift) => ({
    ...shift,
    openingCash: safeNumber(shift.openingCash),
    expectedCash: safeNumber(shift.expectedCash),
    actualCash: safeNumber(shift.actualCash),
    difference: safeNumber(shift.difference),
    status: shift.status || 'closed'
  }));

  if (!state.settings.activeUserId || !state.users.some((user) => user.id === state.settings.activeUserId)) {
    state.settings.activeUserId = state.users[0].id;
  }
}

function bindEvents() {
  elements.navButtons.forEach((button) => button.addEventListener('click', () => switchView(button.dataset.view)));
  elements.productSearch.addEventListener('input', renderCatalog);
  elements.barcodeInput.addEventListener('keydown', handleBarcodeInput);
  elements.inventorySearch.addEventListener('input', renderInventory);
  elements.customerSearch.addEventListener('input', renderCustomers);
  elements.supplierSearch.addEventListener('input', renderSuppliers);
  if (elements.salesFilterStart) elements.salesFilterStart.addEventListener('input', () => {
    if (elements.salesFilterMonth) elements.salesFilterMonth.value = '';
    renderReports();
  });
  if (elements.salesFilterEnd) elements.salesFilterEnd.addEventListener('input', () => {
    if (elements.salesFilterMonth) elements.salesFilterMonth.value = '';
    renderReports();
  });
  if (elements.salesFilterMonth) elements.salesFilterMonth.addEventListener('input', () => {
    if (elements.salesFilterStart) elements.salesFilterStart.value = '';
    if (elements.salesFilterEnd) elements.salesFilterEnd.value = '';
    renderReports();
  });
  elements.discountType.addEventListener('change', renderCart);
  elements.discountValue.addEventListener('input', renderCart);
  elements.cashReceived.addEventListener('input', renderCart);
  if (elements.mixedAmount) elements.mixedAmount.addEventListener('input', renderCart);
  elements.paymentMethod.addEventListener('change', renderCart);
  elements.saleMode.addEventListener('change', renderCart);
  elements.customerSelect.addEventListener('change', renderCart);
  elements.sellerSelect.addEventListener('change', renderCart);
  elements.seedTemplateBtn.addEventListener('click', resetCatalogFromTemplate);
  elements.checkoutBtn.addEventListener('click', checkout);
  elements.saveHoldBtn.addEventListener('click', saveCurrentHold);
  elements.clearCartBtn.addEventListener('click', () => clearCart());
  elements.productForm.addEventListener('submit', saveProductFromForm);
  elements.resetProductForm.addEventListener('click', resetProductFormState);
  elements.customerForm.addEventListener('submit', saveCustomerFromForm);
  elements.resetCustomerForm.addEventListener('click', resetCustomerFormState);
  elements.supplierForm.addEventListener('submit', saveSupplierFromForm);
  elements.resetSupplierForm.addEventListener('click', resetSupplierFormState);
  elements.purchaseForm.addEventListener('submit', savePurchaseFromForm);
  elements.settingsForm.addEventListener('submit', saveSettings);
  if (elements.platformForm) elements.platformForm.addEventListener('submit', savePlatformSettings);
  if (elements.cloudForm) elements.cloudForm.addEventListener('submit', connectCloudSession);
  if (elements.cloudRefreshBtn) elements.cloudRefreshBtn.addEventListener('click', refreshCloudStateFromServer);
  if (elements.cloudSaveBtn) elements.cloudSaveBtn.addEventListener('click', () => pushCurrentBranchStateToCloud('manual'));
  if (elements.cloudDisconnectBtn) elements.cloudDisconnectBtn.addEventListener('click', disconnectCloudSession);
  if (elements.cloudCreateTenantBtn) elements.cloudCreateTenantBtn.addEventListener('click', openCreateCloudTenantWizard);
  if (elements.addTenantBtn) elements.addTenantBtn.addEventListener('click', addTenantFromInput);
  if (elements.addBranchBtn) elements.addBranchBtn.addEventListener('click', addBranchFromInput);
  if (elements.tenantSelect) elements.tenantSelect.addEventListener('change', () => {
    const tenantId = elements.tenantSelect.value;
    const tenant = state.tenants?.[tenantId];
    const branchId = tenant?.branches?.[0]?.id || '';
    if (tenantId && branchId) setActiveTenantBranch(tenantId, branchId);
  });
  if (elements.branchSelect) elements.branchSelect.addEventListener('change', () => {
    const branchId = elements.branchSelect.value;
    if (state.activeTenantId && branchId) setActiveTenantBranch(state.activeTenantId, branchId);
  });
  if (elements.sidebarBranchSwitch) elements.sidebarBranchSwitch.addEventListener('change', () => {
    const branchId = elements.sidebarBranchSwitch.value;
    if (state.activeTenantId && branchId) setActiveTenantBranch(state.activeTenantId, branchId);
  });
  if (elements.createBackupBtn) elements.createBackupBtn.addEventListener('click', () => {
    createBackupSnapshot('manual');
    addLog('Backup manual', 'Guardado localmente');
    persist();
    render();
  });
  if (elements.syncNowBtn) elements.syncNowBtn.addEventListener('click', flushSyncQueue);
  if (elements.addBusinessTypeBtn) elements.addBusinessTypeBtn.addEventListener('click', addCustomBusinessType);
  elements.logoInput.addEventListener('change', handleLogoUpload);
  elements.removeLogoBtn.addEventListener('click', removeLogo);
  elements.userForm.addEventListener('submit', saveUserFromForm);
  elements.resetUserForm.addEventListener('click', resetUserFormState);
  elements.activeUserSelect.addEventListener('change', changeActiveUser);
  elements.openShiftBtn.addEventListener('click', openShift);
  elements.closeShiftBtn.addEventListener('click', closeShift);
  elements.printClosureBtn.addEventListener('click', printTodayClosure);
  if (elements.cashInBtn) elements.cashInBtn.addEventListener('click', () => registerCashAdjustment('in'));
  if (elements.cashOutBtn) elements.cashOutBtn.addEventListener('click', () => registerCashAdjustment('out'));
  elements.printLastTicketBtn.addEventListener('click', printLastTicket);
  if (elements.exportSalesCsvBtn) elements.exportSalesCsvBtn.addEventListener('click', () => exportAccounting('sales'));
  if (elements.exportPurchasesCsvBtn) elements.exportPurchasesCsvBtn.addEventListener('click', () => exportAccounting('purchases'));
  elements.exportDataBtn.addEventListener('click', exportData);
  elements.importDataInput.addEventListener('change', importData);
  elements.resetAppBtn.addEventListener('click', resetApp);
  window.addEventListener('online', renderSyncStatus);
  window.addEventListener('offline', renderSyncStatus);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(defaultState);
    const parsed = JSON.parse(raw);
    const base = deepClone(defaultState);
    return {
      ...base,
      ...parsed,
      appSettings: { ...base.appSettings, ...(parsed.appSettings || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      counters: { ...base.counters, ...(parsed.counters || {}) }
    };
  } catch {
    return deepClone(defaultState);
  }
}

function persist(options = {}) {
  syncActiveTenantData();
  maybeAutoBackup();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('No se pudo guardar en localStorage.', error);
    alert('No se pudo guardar toda la informacion local. Reduce el tamano del logo o exporta un backup.');
  }
  if (!options.skipCloud) scheduleCloudPersist('auto');
}

function normalizeCloudBaseUrl(value) {
  return String(value || 'http://127.0.0.1:4307').trim().replace(/\/+$/, '') || 'http://127.0.0.1:4307';
}

function getCloudConfig() {
  return state.appSettings?.cloud || defaultState.appSettings.cloud;
}

function isCloudConnected() {
  const cloud = getCloudConfig();
  return Boolean(cloud.enabled && cloud.token && cloud.baseUrl);
}

function buildCloudUrl(pathname) {
  const cloud = getCloudConfig();
  return `${normalizeCloudBaseUrl(cloud.baseUrl)}${pathname}`;
}

async function cloudRequest(pathname, options = {}) {
  const cloud = getCloudConfig();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (cloud.token) headers.Authorization = `Bearer ${cloud.token}`;
  const response = await fetch(buildCloudUrl(pathname), {
    method: options.method || 'GET',
    headers,
    body: options.body
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.ok === false) {
    throw new Error(payload.error || `Cloud error ${response.status}`);
  }
  return payload;
}

function getCloudBranchPayloadSnapshot() {
  return deepClone(snapshotActiveStore());
}

function isMeaningfulCloudPayload(payload) {
  if (!payload || typeof payload !== 'object') return false;
  return STORE_KEYS.some((key) => {
    const value = payload[key];
    if (Array.isArray(value)) return value.length > 0;
    return Boolean(value && typeof value === 'object' && Object.keys(value).length);
  });
}

function markCloudSyncPending(reason = 'pendiente') {
  if (!Array.isArray(state.syncQueue)) state.syncQueue = [];
  const existing = state.syncQueue.find((entry) => entry.type === 'cloud-state' && entry.tenantId === state.activeTenantId && entry.branchId === state.activeBranchId);
  if (existing) {
    existing.createdAt = new Date().toISOString();
    existing.payload = { reason };
    return;
  }
  state.syncQueue.push({
    id: uid('sync'),
    type: 'cloud-state',
    payload: { reason },
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    createdAt: new Date().toISOString()
  });
}

function buildTenantMapFromCloud(tenants = [], branches = []) {
  const tenantMap = {};
  tenants.forEach((tenant) => {
    tenantMap[tenant.id] = {
      id: tenant.id,
      name: tenant.name || 'Empresa',
      createdAt: tenant.createdAt || new Date().toISOString(),
      branches: []
    };
  });
  branches.forEach((branch) => {
    if (!tenantMap[branch.tenantId]) {
      tenantMap[branch.tenantId] = {
        id: branch.tenantId,
        name: 'Empresa',
        createdAt: branch.createdAt || new Date().toISOString(),
        branches: []
      };
    }
    tenantMap[branch.tenantId].branches.push({
      id: branch.id,
      name: branch.name || 'Sucursal principal',
      createdAt: branch.createdAt || new Date().toISOString()
    });
  });
  return tenantMap;
}

function applyCloudDirectory(loginPayload) {
  const tenants = Array.isArray(loginPayload?.tenants) ? loginPayload.tenants : [];
  const branches = Array.isArray(loginPayload?.branches) ? loginPayload.branches : [];
  const tenantMap = buildTenantMapFromCloud(tenants, branches);
  if (Object.keys(tenantMap).length) state.tenants = tenantMap;

  const preferredTenantId = loginPayload?.activeTenant?.id || getCloudConfig().tenantId || Object.keys(state.tenants)[0] || '';
  const preferredTenant = state.tenants?.[preferredTenantId] || Object.values(state.tenants || {})[0] || null;
  const preferredBranchId = loginPayload?.activeBranch?.id || getCloudConfig().branchId || preferredTenant?.branches?.[0]?.id || '';

  if (preferredTenant?.id) state.activeTenantId = preferredTenant.id;
  if (preferredBranchId) state.activeBranchId = preferredBranchId;
}

async function restoreCloudSessionFromStorage() {
  const cloud = getCloudConfig();
  if (!cloud.enabled || !cloud.token || !cloud.baseUrl) {
    renderCloudConnectionStatus();
    return;
  }
  try {
    const payload = await cloudRequest('/api/auth/me');
    cloud.enabled = true;
    cloud.userName = payload.user?.name || cloud.userName;
    cloud.userEmail = payload.user?.email || cloud.userEmail || cloud.email;
    cloud.email = payload.user?.email || cloud.email;
    cloud.tenantId = payload.activeTenant?.id || cloud.tenantId;
    cloud.branchId = payload.activeBranch?.id || cloud.branchId;
    applyCloudDirectory(payload);
    await loadCloudBranchState({
      tenantId: state.activeTenantId,
      branchId: state.activeBranchId,
      preserveLocalIfEmpty: false
    });
    renderCloudConnectionStatus();
  } catch (error) {
    cloud.enabled = false;
    cloud.token = '';
    cloud.connectedAt = '';
    cloud.lastError = error.message || 'No se pudo restaurar la sesion cloud.';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
  }
}

function getStoreKey(tenantId, branchId) {
  return `${tenantId || 'tenant'}::${branchId || 'branch'}`;
}

function createEmptyStore(overrides = {}) {
  const base = deepClone(defaultState);
  const store = {};
  STORE_KEYS.forEach((key) => {
    const fallback = Array.isArray(base[key]) ? [] : base[key];
    store[key] = deepClone(fallback);
  });
  store.settings = { ...base.settings, ...overrides };
  return store;
}

function snapshotActiveStore() {
  const base = deepClone(defaultState);
  const snapshot = {};
  STORE_KEYS.forEach((key) => {
    const fallback = Array.isArray(base[key]) ? [] : base[key];
    snapshot[key] = deepClone(state[key] !== undefined ? state[key] : fallback);
  });
  return snapshot;
}

function applyStoreToState(store) {
  const base = deepClone(defaultState);
  STORE_KEYS.forEach((key) => {
    const fallback = Array.isArray(base[key]) ? [] : base[key];
    state[key] = deepClone(store?.[key] !== undefined ? store[key] : fallback);
  });
}

function normalizeUserRole(role) {
  const normalized = String(role || '').trim().toLowerCase();
  if (!normalized) return 'cajero';
  return normalized === 'admin' ? 'dueno' : normalized;
}

function getTenantStoreSnapshot(tenantId, branchId) {
  const storeKey = getStoreKey(tenantId, branchId);
  if (tenantId === state.activeTenantId && branchId === state.activeBranchId) {
    return snapshotActiveStore();
  }
  return state.stores?.[storeKey] ? deepClone(state.stores[storeKey]) : null;
}

function getTenantOwnerUsers(tenantId = state.activeTenantId) {
  const tenant = state.tenants?.[tenantId];
  if (!tenant?.branches?.length) return [];
  const ownerMap = new Map();
  tenant.branches.forEach((branch) => {
    const store = getTenantStoreSnapshot(tenantId, branch.id);
    const users = Array.isArray(store?.users) ? store.users : [];
    users.forEach((entry) => {
      const role = normalizeUserRole(entry?.role);
      if (role !== 'dueno') return;
      const ownerId = entry?.id || uid('user');
      ownerMap.set(ownerId, {
        id: ownerId,
        name: String(entry?.name || 'Dueno').trim() || 'Dueno',
        role: 'dueno',
        pin: String(entry?.pin || '').trim()
      });
    });
  });
  return [...ownerMap.values()];
}

function getGlobalProgramadorUsers() {
  const programmerMap = new Map();
  const collectUsers = (users) => {
    if (!Array.isArray(users)) return;
    users.forEach((entry) => {
      const role = normalizeUserRole(entry?.role);
      if (role !== 'programador') return;
      const programmerId = entry?.id || uid('user');
      programmerMap.set(programmerId, {
        id: programmerId,
        name: String(entry?.name || 'Programador').trim() || 'Programador',
        role: 'programador',
        pin: String(entry?.pin || '').trim() || '1234'
      });
    });
  };

  collectUsers(state.users);
  Object.values(state.stores || {}).forEach((store) => collectUsers(store?.users));
  return [...programmerMap.values()];
}

function syncGlobalProgramadorUsers() {
  const programmerUsers = getGlobalProgramadorUsers();
  if (!programmerUsers.length) return;

  if (!Array.isArray(state.users)) state.users = [];
  programmerUsers.forEach((programmer) => {
    const existing = state.users.find((entry) => entry?.id === programmer.id);
    if (existing) {
      existing.name = programmer.name;
      existing.role = 'programador';
      existing.pin = programmer.pin;
    } else {
      state.users.push(deepClone(programmer));
    }
  });
  state.users = dedupeItemsById(state.users, 'user');

  if (!state.stores || typeof state.stores !== 'object') state.stores = {};
  Object.keys(state.stores).forEach((storeKey) => {
    const store = state.stores[storeKey];
    if (!store || typeof store !== 'object') return;
    if (!Array.isArray(store.users)) store.users = [];
    programmerUsers.forEach((programmer) => {
      const existing = store.users.find((entry) => entry?.id === programmer.id);
      if (existing) {
        existing.name = programmer.name;
        existing.role = 'programador';
        existing.pin = programmer.pin;
      } else {
        store.users.push(deepClone(programmer));
      }
    });
    store.users = dedupeItemsById(store.users, 'user');
  });
}

function syncTenantOwnerUsers(tenantId = state.activeTenantId) {
  const tenant = state.tenants?.[tenantId];
  if (!tenant?.branches?.length) return;
  syncActiveTenantData();
  const ownerUsers = getTenantOwnerUsers(tenantId);
  if (!ownerUsers.length) return;

  tenant.branches.forEach((branch) => {
    const storeKey = getStoreKey(tenantId, branch.id);
    if (!state.stores[storeKey]) {
      state.stores[storeKey] = createEmptyStore({ businessName: tenant.name });
    }
    const store = state.stores[storeKey];
    if (!Array.isArray(store.users)) store.users = [];

    ownerUsers.forEach((owner) => {
      const existing = store.users.find((entry) => entry?.id === owner.id);
      if (existing) {
        existing.name = owner.name;
        existing.role = 'dueno';
        existing.pin = owner.pin;
      } else {
        store.users.push(deepClone(owner));
      }
    });
    store.users = dedupeItemsById(store.users, 'user');
  });

  const activeStoreKey = getStoreKey(state.activeTenantId, state.activeBranchId);
  if (tenantId === state.activeTenantId && state.stores[activeStoreKey]) {
    applyStoreToState(state.stores[activeStoreKey]);
  }
}

function buildTenant(name) {
  return {
    id: uid('tenant'),
    name: name || 'Empresa nueva',
    createdAt: new Date().toISOString(),
    branches: []
  };
}

function buildBranch(name) {
  return {
    id: uid('branch'),
    name: name || 'Sucursal principal',
    createdAt: new Date().toISOString()
  };
}

function ensureTenantState() {
  const base = deepClone(defaultState);
  state.appSettings = { ...base.appSettings, ...(state.appSettings || {}) };

  if (state.settings && state.settings.demoMode !== undefined) {
    state.appSettings.demoMode = Boolean(state.settings.demoMode);
    delete state.settings.demoMode;
  }

  state.tenants = state.tenants && typeof state.tenants === 'object' ? state.tenants : {};
  state.stores = state.stores && typeof state.stores === 'object' ? state.stores : {};

  const hasTenants = Object.keys(state.tenants).length > 0;
  const hasStores = Object.keys(state.stores).length > 0;
  const legacySnapshot = !hasStores ? snapshotActiveStore() : null;

  if (!hasTenants) {
    const tenantName = (state.settings?.businessName || base.settings.businessName || 'Empresa principal').trim();
    const tenant = buildTenant(tenantName || 'Empresa principal');
    const branch = buildBranch('Sucursal principal');
    tenant.branches.push(branch);
    state.tenants[tenant.id] = tenant;
    state.activeTenantId = tenant.id;
    state.activeBranchId = branch.id;
  }

  if (!state.activeTenantId || !state.tenants[state.activeTenantId]) {
    state.activeTenantId = Object.keys(state.tenants)[0];
  }

  const tenant = state.tenants[state.activeTenantId];
  if (!Array.isArray(tenant.branches) || !tenant.branches.length) {
    tenant.branches = [buildBranch('Sucursal principal')];
  }
  if (!state.activeBranchId || !tenant.branches.some((branch) => branch.id === state.activeBranchId)) {
    state.activeBranchId = tenant.branches[0].id;
  }

  const storeKey = getStoreKey(state.activeTenantId, state.activeBranchId);
  if (!state.stores[storeKey]) {
    state.stores[storeKey] = legacySnapshot || createEmptyStore({ businessName: tenant.name });
  }

  applyStoreToState(state.stores[storeKey]);
}

function syncActiveTenantData() {
  if (!state.activeTenantId || !state.activeBranchId) return;
  if (!state.stores || typeof state.stores !== 'object') state.stores = {};
  const storeKey = getStoreKey(state.activeTenantId, state.activeBranchId);
  state.stores[storeKey] = snapshotActiveStore();
}

function getActiveTenant() {
  return state.tenants?.[state.activeTenantId] || null;
}

function getActiveBranch() {
  const tenant = getActiveTenant();
  return tenant?.branches?.find((branch) => branch.id === state.activeBranchId) || null;
}

function renderCloudConnectionStatus() {
  if (!elements.cloudConnectionStatus) return;
  const cloud = getCloudConfig();
  const classes = ['permission-note'];
  let message = 'Modo local activo.';

  if (isCloudConnected()) {
    classes.push('cloud-online');
    const identity = cloud.userName || cloud.userEmail || cloud.email || 'Sesion activa';
    const branch = getActiveBranch()?.name || cloud.branchId || 'sin sucursal';
    const syncInfo = cloud.lastSyncAt ? ` · Ultimo sync ${formatDateTime(cloud.lastSyncAt)}` : '';
    message = `Cloud conectado como ${identity} · ${branch}${syncInfo}`;
  } else if (cloud.lastError) {
    classes.push('cloud-error');
    message = `Cloud desconectado: ${cloud.lastError}`;
  } else if ((cloud.baseUrl || '').trim()) {
    classes.push('cloud-warning');
    message = `Cloud listo para conectar en ${cloud.baseUrl}`;
  }

  elements.cloudConnectionStatus.className = classes.join(' ');
  elements.cloudConnectionStatus.textContent = message;
}

function scheduleCloudPersist(reason = 'auto') {
  if (!isCloudConnected() || isOfflineMode() || window.__omegaCloudApplyingState) return;
  if (!state.activeTenantId || !state.activeBranchId) return;
  if (window.__omegaCloudPersistTimer) window.clearTimeout(window.__omegaCloudPersistTimer);
  window.__omegaCloudPersistTimer = window.setTimeout(() => {
    pushCurrentBranchStateToCloud(reason);
  }, reason === 'manual' ? 50 : 700);
}

async function pushCurrentBranchStateToCloud(reason = 'manual') {
  if (!isCloudConnected()) {
    renderCloudConnectionStatus();
    return false;
  }
  if (isOfflineMode()) {
    markCloudSyncPending(reason);
    renderSyncStatus();
    return false;
  }
  if (!state.activeTenantId || !state.activeBranchId) return false;
  if (window.__omegaCloudSyncInFlight) return false;

  window.__omegaCloudSyncInFlight = true;
  try {
    syncActiveTenantData();
    const payload = getCloudBranchPayloadSnapshot();
    const response = await cloudRequest(`/api/tenants/${encodeURIComponent(state.activeTenantId)}/branches/${encodeURIComponent(state.activeBranchId)}/state`, {
      method: 'PUT',
      body: JSON.stringify({ payload })
    });
    state.appSettings.cloud.lastSyncAt = response.updatedAt || new Date().toISOString();
    state.appSettings.cloud.lastError = '';
    state.syncQueue = Array.isArray(state.syncQueue)
      ? state.syncQueue.filter((entry) => !(entry.type === 'cloud-state' && entry.tenantId === state.activeTenantId && entry.branchId === state.activeBranchId))
      : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderSyncStatus();
    renderCloudConnectionStatus();
    return true;
  } catch (error) {
    state.appSettings.cloud.lastError = error.message || 'No se pudo guardar en cloud.';
    markCloudSyncPending(reason);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderSyncStatus();
    renderCloudConnectionStatus();
    return false;
  } finally {
    window.__omegaCloudSyncInFlight = false;
  }
}

async function loadCloudBranchState({ tenantId, branchId, preserveLocalIfEmpty = true, preferredUserId = '' } = {}) {
  if (!isCloudConnected() || !tenantId || !branchId) return false;
  const currentSnapshot = getCloudBranchPayloadSnapshot();
  const tenant = state.tenants?.[tenantId];
  const tenantName = tenant?.name || state.settings.businessName || defaultState.settings.businessName;
  const response = await cloudRequest(`/api/tenants/${encodeURIComponent(tenantId)}/branches/${encodeURIComponent(branchId)}/state`);
  const hasRemotePayload = isMeaningfulCloudPayload(response.payload);
  const storeKey = getStoreKey(tenantId, branchId);
  const fallbackStore = state.stores?.[storeKey]
    ? deepClone(state.stores[storeKey])
    : createEmptyStore({ businessName: tenantName });
  const nextStore = hasRemotePayload
    ? deepClone(response.payload)
    : (preserveLocalIfEmpty ? deepClone(currentSnapshot) : fallbackStore);

  window.__omegaCloudApplyingState = true;
  try {
    syncActiveTenantData();
    state.activeTenantId = tenantId;
    state.activeBranchId = branchId;
    if (!state.stores || typeof state.stores !== 'object') state.stores = {};
    state.stores[storeKey] = nextStore;
    applyStoreToState(nextStore);
    ensureBaseRecords();
    if (preferredUserId && state.users.some((user) => user.id === preferredUserId)) {
      state.settings.activeUserId = preferredUserId;
      if (state.stores[storeKey]?.settings) state.stores[storeKey].settings.activeUserId = preferredUserId;
    }
    state.appSettings.cloud.tenantId = tenantId;
    state.appSettings.cloud.branchId = branchId;
    state.appSettings.cloud.lastSyncAt = response.updatedAt || state.appSettings.cloud.lastSyncAt;
    state.appSettings.cloud.lastError = '';
    persist({ skipCloud: true });
    render();
  } finally {
    window.__omegaCloudApplyingState = false;
  }

  if (!hasRemotePayload && preserveLocalIfEmpty) {
    await pushCurrentBranchStateToCloud('initial-import');
  }
  return true;
}

async function refreshCloudStateFromServer() {
  if (!isCloudConnected()) {
    alert('Primero conecta esta instancia al backend cloud.');
    return;
  }
  try {
    const payload = await cloudRequest('/api/auth/me');
    applyCloudDirectory(payload);
    await loadCloudBranchState({
      tenantId: state.activeTenantId,
      branchId: state.activeBranchId,
      preserveLocalIfEmpty: false,
      preferredUserId: state.settings.activeUserId
    });
    renderCloudConnectionStatus();
    alert('Estado cloud recargado correctamente.');
  } catch (error) {
    state.appSettings.cloud.lastError = error.message || 'No se pudo recargar cloud.';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert(state.appSettings.cloud.lastError);
  }
}

async function switchCloudBranch(branchId, preferredUserId = state.settings?.activeUserId || '') {
  if (!isCloudConnected() || !branchId) return false;
  try {
    await pushCurrentBranchStateToCloud('before-switch');
    await cloudRequest('/api/auth/switch-branch', {
      method: 'POST',
      body: JSON.stringify({ branchId })
    });
    const tenantId = Object.values(state.tenants || {}).find((tenant) => tenant.branches?.some((branch) => branch.id === branchId))?.id || state.activeTenantId;
    await loadCloudBranchState({
      tenantId,
      branchId,
      preserveLocalIfEmpty: false,
      preferredUserId
    });
    return true;
  } catch (error) {
    state.appSettings.cloud.lastError = error.message || 'No se pudo cambiar de sucursal en cloud.';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert(state.appSettings.cloud.lastError);
    return false;
  }
}

function setActiveTenantBranch(tenantId, branchId) {
  const preferredUserId = state.settings?.activeUserId || '';
  if (isCloudConnected()) {
    const tenant = state.tenants?.[tenantId];
    const resolvedBranchId = tenant?.branches?.some((branch) => branch.id === branchId)
      ? branchId
      : tenant?.branches?.[0]?.id || branchId;
    if (resolvedBranchId) {
      switchCloudBranch(resolvedBranchId, preferredUserId);
      return;
    }
  }
  syncActiveTenantData();
  const tenant = state.tenants?.[tenantId];
  if (!tenant) return;

  tenant.branches = sanitizeBranchList(tenant.branches);
  if (!tenant.branches.length) tenant.branches = [buildBranch('Sucursal principal')];

  const resolvedBranchId = tenant.branches.some((branch) => branch.id === branchId)
    ? branchId
    : tenant.branches[0].id;

  state.activeTenantId = tenant.id;
  state.activeBranchId = resolvedBranchId;
  const storeKey = getStoreKey(state.activeTenantId, state.activeBranchId);
  if (!state.stores[storeKey]) {
    state.stores[storeKey] = createEmptyStore({ businessName: tenant.name || defaultState.settings.businessName });
  }
  applyStoreToState(state.stores[storeKey]);
  ensureBaseRecords();
  if (preferredUserId && state.users.some((user) => user.id === preferredUserId)) {
    state.settings.activeUserId = preferredUserId;
    if (state.stores[storeKey]?.settings) {
      state.stores[storeKey].settings.activeUserId = preferredUserId;
    }
  }
  persist();
  render();
}

function renderTenantControls() {
  if (!elements.tenantSelect || !elements.branchSelect) return;
  const tenants = Object.values(state.tenants || {});
  const sidebarBranchSwitch = elements.sidebarBranchSwitch;
  if (!tenants.length) {
    elements.tenantSelect.innerHTML = `<option value="">${escapeHtml(state.settings.businessName || 'Empresa principal')}</option>`;
    elements.branchSelect.innerHTML = '<option value="">Sucursal principal</option>';
    if (sidebarBranchSwitch) sidebarBranchSwitch.innerHTML = '<option value="">Sucursal principal</option>';
    return;
  }
  elements.tenantSelect.innerHTML = tenants.map((tenant) => `<option value="${tenant.id}">${escapeHtml(tenant.name)}</option>`).join('');
  if (state.activeTenantId) elements.tenantSelect.value = state.activeTenantId;
  const activeTenant = getActiveTenant();
  const branches = activeTenant?.branches || [];
  elements.branchSelect.innerHTML = branches.map((branch) => `<option value="${branch.id}">${escapeHtml(branch.name)}</option>`).join('');
  if (state.activeBranchId) elements.branchSelect.value = state.activeBranchId;
}

function addTenantFromInput() {
  if (!requireCapability('manage.tenants', 'Solo programacion puede crear empresas del POS.')) return;
  if (!elements.tenantNameInput) return;
  const name = elements.tenantNameInput.value.trim();
  if (!name) return;
  const tenant = buildTenant(name);
  const branch = buildBranch('Sucursal principal');
  tenant.branches.push(branch);
  state.tenants[tenant.id] = tenant;
  state.activeTenantId = tenant.id;
  state.activeBranchId = branch.id;
  const storeKey = getStoreKey(tenant.id, branch.id);
  state.stores[storeKey] = createEmptyStore({ businessName: name });
  elements.tenantNameInput.value = '';
  addLog('Empresa creada', name);
  persist();
  render();
}

function addBranchFromInput() {
  if (!requireCapability('manage.tenants', 'Solo programacion puede crear sucursales del POS.')) return;
  if (!elements.branchNameInput) return;
  const tenant = getActiveTenant();
  if (!tenant) return;
  const name = elements.branchNameInput.value.trim();
  if (!name) return;
  const branch = buildBranch(name);
  tenant.branches.push(branch);
  const storeKey = getStoreKey(tenant.id, branch.id);
  state.stores[storeKey] = createEmptyStore({ businessName: state.settings.businessName });
  state.activeBranchId = branch.id;
  elements.branchNameInput.value = '';
  addLog('Sucursal creada', `${tenant.name} · ${name}`);
  persist();
  render();
}

function maybeAutoBackup() {
  const settings = state.appSettings || defaultState.appSettings;
  if (!settings.backupEnabled) return;
  const interval = Math.max(1, Math.round(safeNumber(settings.backupIntervalHours || 12)));
  const last = settings.lastBackupAt ? new Date(settings.lastBackupAt) : null;
  const now = new Date();
  if (last && !Number.isNaN(last.getTime())) {
    const diffHours = Math.floor((now.getTime() - last.getTime()) / 3600000);
    if (diffHours < interval) return;
  }
  createBackupSnapshot('auto');
  state.appSettings.lastBackupAt = now.toISOString();
}

function createBackupSnapshot(reason = 'manual') {
  if (!Array.isArray(state.backups)) state.backups = [];
  const tenant = getActiveTenant();
  const branch = getActiveBranch();
  state.backups.unshift({
    id: uid('backup'),
    createdAt: new Date().toISOString(),
    reason,
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    tenantName: tenant?.name || '',
    branchName: branch?.name || '',
    payload: snapshotActiveStore()
  });
  state.backups = state.backups.slice(0, 20);
}

function restoreBackup(backupId) {
  if (!requireCapability('manage.settings', 'Solo administracion puede restaurar backups.')) return;
  const backup = state.backups.find((entry) => entry.id === backupId);
  if (!backup) return;
  if (!confirm(`Restaurar backup ${formatDateTime(backup.createdAt)}? Se reemplazaran los datos actuales de la sucursal.`)) return;
  applyStoreToState(backup.payload);
  addLog('Backup restaurado', `${backup.tenantName || ''} ${backup.branchName || ''}`.trim());
  persist();
  render();
}

function renderBackups() {
  if (!elements.backupList) return;
  const backups = Array.isArray(state.backups) ? state.backups : [];
  elements.backupList.innerHTML = backups.length
    ? backups.map((backup) => {
        const labelParts = [backup.tenantName, backup.branchName].filter(Boolean);
        const label = labelParts.length ? ` · ${labelParts.join(' · ')}` : '';
        return `
        <div class="summary-row">
          <div>
            <strong>${formatDateTime(backup.createdAt)}</strong>
            <div class="muted">${escapeHtml(backup.reason === 'auto' ? 'Automatico' : 'Manual')}${escapeHtml(label)}</div>
          </div>
          <button class="small-btn" onclick="omegaPos.restoreBackup('${backup.id}')">Restaurar</button>
        </div>
      `;
      }).join('')
    : emptyState('Aun no hay backups guardados.');
}

function isOfflineMode() {
  if (state.appSettings?.offlineMode) return true;
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function queueSyncEvent(type, payload) {
  if (!isOfflineMode()) return;
  if (!Array.isArray(state.syncQueue)) state.syncQueue = [];
  state.syncQueue.push({
    id: uid('sync'),
    type,
    payload,
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    createdAt: new Date().toISOString()
  });
}

function flushSyncQueue() {
  if (!requireCapability('manage.settings', 'Solo administracion puede sincronizar.')) return;
  if (isCloudConnected()) {
    pushCurrentBranchStateToCloud('manual').then((ok) => {
      if (ok) {
        addLog('Sincronizacion cloud', 'Sucursal actual enviada correctamente');
        persist({ skipCloud: true });
        render();
        alert('Sincronizacion cloud completada.');
      }
    });
    return;
  }
  const count = Array.isArray(state.syncQueue) ? state.syncQueue.length : 0;
  state.syncQueue = [];
  addLog('Sincronizacion manual', `Pendientes enviados: ${count}`);
  persist();
  render();
  alert('Sincronizacion simulada completada.');
}

function renderSyncStatus() {
  const cloud = getCloudConfig();
  if (elements.syncStatusLabel) {
    const status = isOfflineMode() ? 'Offline' : (isCloudConnected() ? 'Cloud online' : 'Local');
    const pending = Array.isArray(state.syncQueue) ? state.syncQueue.length : 0;
    const branch = getActiveBranch()?.name || cloud.branchId || 'sin sucursal';
    const syncInfo = cloud.lastSyncAt ? ` · Ultimo sync ${formatDateTime(cloud.lastSyncAt)}` : '';
    elements.syncStatusLabel.textContent = `Estado: ${status} · Pendientes: ${pending}${isCloudConnected() ? ` · ${branch}${syncInfo}` : ''}`;
  }
  if (elements.syncQueueList) {
    const queue = Array.isArray(state.syncQueue) ? state.syncQueue.slice(-6).reverse() : [];
    elements.syncQueueList.innerHTML = queue.length
      ? queue.map((entry) => `
          <div class="summary-row">
            <span>${escapeHtml(entry.type)} · ${formatDateTime(entry.createdAt)}</span>
            <span class="badge soft">Pendiente</span>
          </div>
        `).join('')
      : emptyState('No hay sincronizaciones pendientes.');
  }
  renderCloudConnectionStatus();
}

function cloneTemplateProducts(type, fallbackType = 'mini-market') {
  const normalized = normalizeBusinessType(type);
  const template = templates[normalized] || templates[type] || templates[fallbackType];
  if (!template) return [];
  return template.map((product) => ({
    id: uid('product'),
    barcode: generateBarcode(),
    ...product
  }));
}

function normalizeBusinessType(value) {
  return (value || '').toString().trim().toLowerCase();
}

function resolveBusinessTypeValue(value) {
  const normalized = normalizeBusinessType(value);
  const baseMatch = businessTypeOptions.find((option) => normalizeBusinessType(option.value) === normalized);
  if (baseMatch) return baseMatch.value;
  const customMatch = (state.settings?.customBusinessTypes || []).find((entry) => normalizeBusinessType(entry) === normalized);
  return customMatch || value;
}

function isRestaurantBusiness(type = state.settings?.businessType) {
  const normalized = normalizeBusinessType(type);
  return normalized === 'restaurante' || normalized === 'bar-restaurante';
}

function getBusinessTypeLabel(value) {
  const normalized = normalizeBusinessType(resolveBusinessTypeValue(value));
  const base = businessTypeOptions.find((option) => normalizeBusinessType(option.value) === normalized);
  if (base) return base.label;
  const custom = (state.settings.customBusinessTypes || []).find((entry) => normalizeBusinessType(entry) === normalized);
  return custom || value || 'General';
}

function getExpiryLabel(product) {
  if (!state.settings?.lotTrackingEnabled) return '';
  if (!product?.expiryDate) return '';
  const expiry = new Date(product.expiryDate);
  if (Number.isNaN(expiry.getTime())) return `Vence ${product.expiryDate}`;
  const today = new Date();
  const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / 86400000);
  if (diffDays < 0) return `Vencido ${product.expiryDate}`;
  if (diffDays <= 30) return `Caduca en ${diffDays} dia(s)`;
  return `Vence ${product.expiryDate}`;
}

function renderBusinessTypeOptions() {
  if (!elements.businessType) return;
  const custom = Array.isArray(state.settings.customBusinessTypes) ? state.settings.customBusinessTypes : [];
  const baseKeys = new Set(businessTypeOptions.map((option) => normalizeBusinessType(option.value)));
  const uniqueCustom = [];
  custom.forEach((entry) => {
    const normalized = normalizeBusinessType(entry);
    if (!normalized || baseKeys.has(normalized)) return;
    if (uniqueCustom.some((value) => normalizeBusinessType(value) === normalized)) return;
    uniqueCustom.push(entry.trim());
  });
  const options = [
    ...businessTypeOptions,
    ...uniqueCustom.map((value) => ({ value, label: value }))
  ];
  elements.businessType.innerHTML = options.map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`).join('');
}

function addCustomBusinessType() {
  if (!requireCapability('manage.templates', 'Solo programacion puede crear o cambiar rubros base.')) return;
  if (!elements.businessTypeCustom || !elements.addBusinessTypeBtn) return;
  const raw = elements.businessTypeCustom.value.trim();
  if (!raw) return;
  const normalized = normalizeBusinessType(raw);
  const baseMatch = businessTypeOptions.some((option) => normalizeBusinessType(option.value) === normalized);
  const existing = (state.settings.customBusinessTypes || []).some((entry) => normalizeBusinessType(entry) === normalized);
  if (baseMatch || existing) {
    alert('Ese rubro ya existe.');
    return;
  }
  state.settings.customBusinessTypes = Array.isArray(state.settings.customBusinessTypes) ? state.settings.customBusinessTypes : [];
  state.settings.customBusinessTypes.push(raw);
  state.settings.businessType = raw;
  elements.businessTypeCustom.value = '';
  addLog('Rubro creado', raw);
  persist();
  render();
}

function switchView(viewName) {
  elements.navButtons.forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
  elements.views.forEach((view) => view.classList.toggle('active', view.id === `view-${viewName}`));
}

function render() {
  ensureBaseRecords();
  renderBranding();
  renderSelects();
  renderDashboard();
  renderCatalog();
  renderCart();
  renderCustomers();
  renderReceivables();
  renderSuppliers();
  renderPayables();
  renderPurchases();
  renderInventory();
  renderReports();
  renderUsers();
  syncSettingsForm();
  applyDemoModeUi();
}

function renderBranding() {
  const accent = normalizeColor(state.settings.accentColor);
  document.documentElement.style.setProperty('--accent', accent);
  document.documentElement.style.setProperty('--accent-soft', hexToRgba(accent, 0.14));
  const platformName = (state.appSettings?.platformName || 'Omega POS').trim();
  const platformBrand = (state.appSettings?.platformBrand || '').trim();
  const platformTagline = (state.appSettings?.platformTagline || '').trim();
  document.title = `${state.settings.businessName} - ${platformName}`;
  if (elements.platformBrand) {
    elements.platformBrand.textContent = platformBrand || 'Grupo Omega';
    elements.platformBrand.hidden = !state.appSettings?.showPlatformBrand;
  }
  if (elements.platformName) elements.platformName.textContent = platformName;
  if (elements.platformTagline) {
    elements.platformTagline.textContent = platformTagline || 'Plataforma POS para negocios.';
    elements.platformTagline.hidden = !platformTagline;
  }
  elements.businessNameLabel.textContent = state.settings.businessName;
  elements.businessTypeLabel.textContent = getBusinessTypeLabel(state.settings.businessType);
  elements.businessPhoneLabel.textContent = state.settings.phone || 'Sin telefono';
  elements.businessAddressLabel.textContent = state.settings.address || 'Sin direccion';
  if (elements.sidebarSlogan) elements.sidebarSlogan.textContent = state.settings.slogan;
  elements.heroTitle.textContent = state.settings.businessName;
  elements.heroSubtitle.textContent = state.settings.address ? `${state.settings.slogan} · ${state.settings.address}` : state.settings.slogan;
  elements.heroBusinessType.textContent = getBusinessTypeLabel(state.settings.businessType);
  elements.heroTaxTag.textContent = `IVA ${safeNumber(state.settings.taxRate)}%`;
  elements.heroUserTag.textContent = `Vendedor: ${getActiveUser()?.name || 'Sin vendedor'}`;
  if (elements.heroCompanyTag) {
    const tenant = getActiveTenant();
    if (tenant?.name) {
      elements.heroCompanyTag.textContent = tenant.name;
      elements.heroCompanyTag.classList.remove('hidden');
    } else {
      elements.heroCompanyTag.classList.add('hidden');
    }
  }
  if (elements.heroBranchTag) {
    const branch = getActiveBranch();
    if (branch?.name) {
      elements.heroBranchTag.textContent = `Sucursal: ${branch.name}`;
      elements.heroBranchTag.classList.remove('hidden');
    } else {
      elements.heroBranchTag.classList.add('hidden');
    }
  }
  syncLogoPreview();
}

function renderSelects() {
  const selectedCustomer = elements.customerSelect.value || 'walkin';
  const selectedSeller = elements.sellerSelect.value || state.settings.activeUserId;
  const selectedSupplier = elements.purchaseSupplierSelect.value || '';
  const selectedProduct = elements.purchaseProductSelect.value || '';

  elements.customerSelect.innerHTML = state.customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
  elements.sellerSelect.innerHTML = state.users.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.role)}</option>`).join('');
  elements.activeUserSelect.innerHTML = state.users.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.role)}</option>`).join('');
  elements.purchaseSupplierSelect.innerHTML = state.suppliers.length ? state.suppliers.map((supplier) => `<option value="${supplier.id}">${escapeHtml(supplier.name)}</option>`).join('') : '<option value="">Primero crea un proveedor</option>';
  elements.purchaseProductSelect.innerHTML = state.products.length ? state.products.map((product) => `<option value="${product.id}">${escapeHtml(product.name)}</option>`).join('') : '<option value="">Sin productos</option>';

  elements.customerSelect.value = state.customers.some((customer) => customer.id === selectedCustomer) ? selectedCustomer : 'walkin';
  elements.sellerSelect.value = state.users.some((user) => user.id === selectedSeller) ? selectedSeller : state.settings.activeUserId;
  elements.activeUserSelect.value = state.settings.activeUserId;
  if (state.suppliers.some((supplier) => supplier.id === selectedSupplier)) elements.purchaseSupplierSelect.value = selectedSupplier;
  if (state.products.some((product) => product.id === selectedProduct)) elements.purchaseProductSelect.value = selectedProduct;
}

function syncSettingsForm() {
  elements.businessName.value = state.settings.businessName;
  renderBusinessTypeOptions();
  elements.businessType.value = state.settings.businessType;
  elements.businessSlogan.value = state.settings.slogan;
  elements.businessPhone.value = state.settings.phone;
  elements.businessAddress.value = state.settings.address;
  if (elements.currencyCode) elements.currencyCode.value = state.settings.currencyCode;
  if (elements.currencyLocale) elements.currencyLocale.value = state.settings.currencyLocale;
  if (elements.demoMode) elements.demoMode.checked = Boolean(state.appSettings?.demoMode);
  if (elements.platformBrandInput) elements.platformBrandInput.value = state.appSettings?.platformBrand || '';
  if (elements.platformNameInput) elements.platformNameInput.value = state.appSettings?.platformName || '';
  if (elements.platformTaglineInput) elements.platformTaglineInput.value = state.appSettings?.platformTagline || '';
  if (elements.showPlatformBrand) elements.showPlatformBrand.checked = Boolean(state.appSettings?.showPlatformBrand);
  if (elements.backupEnabled) elements.backupEnabled.checked = Boolean(state.appSettings?.backupEnabled);
  if (elements.backupInterval) elements.backupInterval.value = safeNumber(state.appSettings?.backupIntervalHours || 12);
  if (elements.autoLockMinutes) elements.autoLockMinutes.value = Math.max(0, Math.round(safeNumber(state.appSettings?.autoLockMinutes ?? defaultState.appSettings.autoLockMinutes)));
  if (elements.offlineMode) elements.offlineMode.checked = Boolean(state.appSettings?.offlineMode);
  if (elements.cloudBaseUrl) elements.cloudBaseUrl.value = state.appSettings?.cloud?.baseUrl || defaultState.appSettings.cloud.baseUrl;
  if (elements.cloudEmail) elements.cloudEmail.value = state.appSettings?.cloud?.email || '';
  if (elements.cloudPassword) elements.cloudPassword.value = '';
  if (elements.fiscalEnabled) elements.fiscalEnabled.checked = Boolean(state.settings.fiscalEnabled);
  if (elements.fiscalCountry) elements.fiscalCountry.value = state.settings.fiscalCountry || 'NI';
  if (elements.fiscalId) elements.fiscalId.value = state.settings.fiscalId || '';
  if (elements.fiscalSeries) elements.fiscalSeries.value = state.settings.fiscalSeries || '';
  if (elements.fiscalResolution) elements.fiscalResolution.value = state.settings.fiscalResolution || '';
  if (elements.fiscalNote) elements.fiscalNote.value = state.settings.fiscalNote || '';
  if (elements.lotTrackingEnabled) elements.lotTrackingEnabled.checked = Boolean(state.settings.lotTrackingEnabled);
  elements.taxRate.value = safeNumber(state.settings.taxRate);
  elements.accentColor.value = normalizeColor(state.settings.accentColor);
  elements.receiptFooter.value = state.settings.receiptFooter;
}

function applyDemoModeUi() {
  if (!elements.resetAppBtn) return;
  const isDemo = Boolean(state.appSettings?.demoMode) && hasCapability('manage.reset');
  elements.resetAppBtn.classList.toggle('hidden', !isDemo);
  elements.resetAppBtn.disabled = !isDemo;
}

function applyLotTrackingUi() {
  const enabled = Boolean(state.settings?.lotTrackingEnabled);
  setDisabled(elements.productLot, !enabled);
  setDisabled(elements.productExpiry, !enabled);
}

function syncLogoPreview() {
  const logo = state.settings.logoDataUrl;
  toggleLogo(elements.sidebarLogo, elements.sidebarLogoFallback, logo);
  toggleLogo(elements.settingsLogoPreview, elements.settingsLogoFallback, logo);
}

function toggleLogo(imageEl, fallbackEl, logo) {
  if (logo) {
    imageEl.src = logo;
    imageEl.hidden = false;
    fallbackEl.hidden = true;
  } else {
    imageEl.hidden = true;
    fallbackEl.hidden = false;
    fallbackEl.textContent = getInitial(state.settings.businessName);
  }
}
function renderDashboard() {
  const activeSales = getActiveSales();
  const today = getTodayKey();
  const month = today.slice(0, 7);
  const todaySales = activeSales.filter((sale) => sale.createdAt.startsWith(today));
  const monthSales = activeSales.filter((sale) => sale.createdAt.startsWith(month));
  const lowStockProducts = getLowStockProducts();

  elements.salesToday.textContent = formatCurrency(sumBy(todaySales, 'total'));
  elements.salesMonth.textContent = formatCurrency(sumBy(monthSales, 'total'));
  elements.profitToday.textContent = formatCurrency(sumBy(todaySales, 'profit'));
  elements.receivablesTotal.textContent = formatCurrency(getReceivablesTotal());
  elements.payablesTotal.textContent = formatCurrency(getPayablesTotal());
  elements.lowStockCount.textContent = String(lowStockProducts.length);

  elements.lowStockList.innerHTML = lowStockProducts.length
    ? lowStockProducts.slice(0, 8).map((product) => `
        <div class="summary-row">
          <div>
            <strong>${escapeHtml(product.name)}</strong>
            <div class="muted">${escapeHtml(product.category)} · Min ${product.minStock}</div>
          </div>
          <span class="badge danger">Stock ${product.stock}</span>
        </div>
      `).join('')
    : emptyState('No hay productos en alerta.');

  const recentSales = [...state.sales].sort(sortByDateDesc('createdAt')).slice(0, 4);
  elements.recentSalesList.innerHTML = recentSales.length
    ? recentSales.map((sale) => `
        <div class="dashboard-feed-row">
          <div class="dashboard-feed-main">
            <strong>${escapeHtml(sale.number || sale.id)}</strong>
            <div class="muted">${formatDateTime(sale.createdAt)}</div>
            <div class="muted">${escapeHtml(sale.customerName || 'Consumidor final')}</div>
          </div>
          <span class="badge ${sale.status === 'returned' ? 'danger' : ''}">${sale.status === 'returned' ? 'Devuelta' : formatCurrency(sale.total)}</span>
        </div>
      `).join('')
    : emptyState('Aun no hay ventas registradas.');

  const sellerMap = new Map();
  activeSales.forEach((sale) => {
    const key = sale.sellerName || 'Sin vendedor';
    const bucket = sellerMap.get(key) || { name: key, total: 0, count: 0 };
    bucket.total += safeNumber(sale.total);
    bucket.count += 1;
    sellerMap.set(key, bucket);
  });

  const topSellers = [...sellerMap.values()].sort((a, b) => b.total - a.total).slice(0, 5);
  elements.topSellersList.innerHTML = topSellers.length
    ? topSellers.map((entry) => `
        <div class="dashboard-feed-row">
          <div class="dashboard-feed-main">
            <strong>${escapeHtml(entry.name)}</strong>
            <div class="muted">${entry.count} venta(s)</div>
          </div>
          <span class="badge">${formatCurrency(entry.total)}</span>
        </div>
      `).join('')
    : emptyState('Todavia no hay vendedores con ventas.');

  renderShiftStatusPanel();
}

function renderShiftStatusPanel() {
  const openShiftRecord = getOpenShift();
  if (openShiftRecord) {
    const cashSales = getCashSalesForShift(openShiftRecord.id);
    const expected = openShiftRecord.openingCash + cashSales;
    elements.shiftStatusPanel.innerHTML = `
      <div class="dashboard-feed-row">
        <div class="dashboard-feed-main">
          <strong>${escapeHtml(openShiftRecord.number)}</strong>
          <div class="muted">Abierto por ${escapeHtml(openShiftRecord.openedByName)} · ${formatDateTime(openShiftRecord.openedAt)}</div>
        </div>
        <span class="badge">Abierto</span>
      </div>
      <div class="dashboard-feed-kpis">
        <div class="dashboard-kpi-row"><span>Caja inicial</span><strong>${formatCurrency(openShiftRecord.openingCash)}</strong></div>
        <div class="dashboard-kpi-row"><span>Ventas en efectivo</span><strong>${formatCurrency(cashSales)}</strong></div>
        <div class="dashboard-kpi-row"><span>Efectivo esperado</span><strong>${formatCurrency(expected)}</strong></div>
      </div>
    `;
    return;
  }

  const lastShift = [...state.shifts].sort(sortByDateDesc('openedAt'))[0];
  elements.shiftStatusPanel.innerHTML = lastShift
    ? `
      <div class="dashboard-feed-row">
        <div class="dashboard-feed-main">
          <strong>${escapeHtml(lastShift.number)}</strong>
          <div class="muted">${formatDateTime(lastShift.openedAt)}${lastShift.closedAt ? ` · Cerrado ${formatDateTime(lastShift.closedAt)}` : ''}</div>
        </div>
        <span class="badge soft">${escapeHtml(lastShift.status)}</span>
      </div>
      <div class="dashboard-feed-kpis">
        <div class="dashboard-kpi-row"><span>Efectivo esperado</span><strong>${formatCurrency(lastShift.expectedCash)}</strong></div>
        <div class="dashboard-kpi-row"><span>Efectivo real</span><strong>${formatCurrency(lastShift.actualCash)}</strong></div>
        <div class="dashboard-kpi-row"><span>Diferencia</span><strong>${formatCurrency(lastShift.difference)}</strong></div>
      </div>
    `
    : emptyState('Todavia no has abierto ningun turno.');
}

function renderCatalog() {
  const query = normalizeText(elements.productSearch.value);
  const products = [...state.products]
    .filter((product) => {
      if (!query) return true;
      return [product.name, product.category, product.barcode, product.sku || ''].some((field) => normalizeText(field).includes(query));
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));

  if (!products.length) {
    elements.catalogGrid.innerHTML = emptyState('No se encontraron productos para mostrar.');
    return;
  }

  elements.catalogGrid.innerHTML = '';
  products.forEach((product) => {
    const node = elements.catalogTemplate.content.firstElementChild.cloneNode(true);
    node.querySelector('.catalog-name').textContent = product.name;
    const skuLabel = product.sku ? ` · SKU ${product.sku}` : '';
    const unitLabel = product.unit ? ` · ${product.unit}` : '';
    const expiryLabel = getExpiryLabel(product);
    const expiryText = expiryLabel ? ` · ${expiryLabel}` : '';
    node.querySelector('.catalog-meta').textContent = `${product.category} · Stock ${product.stock} · ${product.barcode}${skuLabel}${unitLabel}${expiryText}`;
    node.querySelector('.catalog-price').textContent = formatCurrency(product.price);
    node.disabled = product.stock <= getQuantityReservedInCart(product.id);
    node.addEventListener('click', () => addToCart(product.id));
    elements.catalogGrid.appendChild(node);
  });
}

function parseScannedCode(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return { code: '', quantity: 1 };
  const match = trimmed.match(/^(.+?)[x*](\d+(?:[.,]\d+)?)$/i);
  if (!match) return { code: trimmed, quantity: 1 };
  const qty = Math.max(1, Math.round(safeNumber(match[2].replace(',', '.'))));
  return { code: match[1].trim(), quantity: qty || 1 };
}

function findProductByCode(code) {
  if (!code) return null;
  const normalized = code.trim();
  return state.products.find((entry) => entry.barcode === normalized || entry.sku === normalized) || null;
}

function handleBarcodeInput(event) {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  const { code, quantity } = parseScannedCode(event.target.value);
  if (!code) return;
  const product = findProductByCode(code);
  if (!product) {
    alert('No se encontro un producto con ese codigo o SKU.');
    addLog('Busqueda de barcode sin resultado', code);
    event.target.value = '';
    return;
  }
  addToCart(product.id, quantity);
  event.target.value = '';
}
function renderCart() {
  const totals = getCartTotals();

  elements.cartList.innerHTML = state.cart.length
    ? state.cart.map((item) => {
        const lineGross = item.price * item.quantity;
        const lineDiscount = clamp(item.lineDiscount, 0, lineGross);
        const lineTotal = lineGross - lineDiscount;
        return `
          <div class="cart-row">
            <div class="cart-main">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <div class="muted">${escapeHtml(item.barcode || 'Sin barcode')} · ${escapeHtml(item.unit || 'unidad')}</div>
              </div>
              <div class="cart-total">
                <strong>${formatCurrency(lineTotal)}</strong>
                <button class="small-btn danger" onclick="omegaPos.removeCartItem('${item.productId}')">Eliminar</button>
              </div>
            </div>
            <div class="cart-meta">
              <div>
                <strong>${formatCurrency(item.price)}</strong>
                <div class="muted">Precio</div>
              </div>
              <div class="cart-tools">
                <button class="small-btn" onclick="omegaPos.decrementCartItem('${item.productId}')">-</button>
                <input class="small-input" type="number" min="1" step="1" value="${item.quantity}" onchange="omegaPos.setCartQuantity('${item.productId}', this.value)" />
                <button class="small-btn" onclick="omegaPos.incrementCartItem('${item.productId}')">+</button>
              </div>
              <div>
                <input class="small-input" type="number" min="0" step="0.01" value="${lineDiscount.toFixed(2)}" onchange="omegaPos.setLineDiscount('${item.productId}', this.value)" />
                <div class="muted">Desc C$</div>
              </div>
            </div>
          </div>
        `;
      }).join('')
    : emptyState('Agrega productos para iniciar una venta.');

  elements.cartSubtotal.textContent = formatCurrency(totals.subtotal);
  elements.cartLineDiscount.textContent = formatCurrency(totals.lineDiscountTotal);
  elements.cartDiscount.textContent = formatCurrency(totals.discountAmount);
  elements.cartTax.textContent = formatCurrency(totals.taxAmount);
  elements.cartTotal.textContent = formatCurrency(totals.total);

  const saleMode = elements.saleMode.value;
  const paymentMethod = elements.paymentMethod.value;
  const isCashSale = saleMode === 'contado' && paymentMethod === 'efectivo';
  const isMixedSale = saleMode === 'contado' && paymentMethod === 'mixto';

  if (elements.mixedMethod) elements.mixedMethod.classList.toggle('hidden', !isMixedSale);
  if (elements.mixedAmount) elements.mixedAmount.classList.toggle('hidden', !isMixedSale);
  if (elements.mixedMethod) setDisabled(elements.mixedMethod, !isMixedSale);
  if (elements.mixedAmount) setDisabled(elements.mixedAmount, !isMixedSale);

  const canReceiveCash = isCashSale || isMixedSale;
  setDisabled(elements.cashReceived, !canReceiveCash);
  if (!canReceiveCash) elements.cashReceived.value = '';
  if (!isMixedSale && elements.mixedAmount) elements.mixedAmount.value = '';

  const cashReceived = safeNumber(elements.cashReceived.value);
  if (isMixedSale) {
    const mixedAmount = safeNumber(elements.mixedAmount?.value);
    const clampedMixed = clamp(mixedAmount, 0, totals.total);
    const requiredCash = Math.max(0, totals.total - clampedMixed);
    const changeDue = Math.max(0, cashReceived - requiredCash);
    elements.changeDue.value = `Cambio: ${formatCurrency(changeDue)}`;
  } else {
    const changeDue = isCashSale ? Math.max(0, cashReceived - totals.total) : 0;
    elements.changeDue.value = `Cambio: ${formatCurrency(changeDue)}`;
  }

  const holds = [...state.holds].sort(sortByDateDesc('createdAt'));
  elements.holdsList.innerHTML = holds.length
    ? holds.map((hold) => {
        const ageHours = Math.floor((Date.now() - new Date(hold.createdAt).getTime()) / 3600000);
        const badgeClass = ageHours >= 3 ? 'danger' : 'soft';
        return `
          <div class="hold-row">
            <div>
              <strong>${escapeHtml(hold.number)}</strong>
              <div class="muted">${formatDateTime(hold.createdAt)} · ${hold.items.length} producto(s)</div>
              <div class="muted">${escapeHtml(hold.preview)}</div>
            </div>
            <span class="badge ${badgeClass}">${formatCurrency(hold.total)}</span>
            <button class="small-btn soft" onclick="omegaPos.loadHold('${hold.id}')">Cargar</button>
            <button class="small-btn danger" onclick="omegaPos.deleteHold('${hold.id}')">Eliminar</button>
          </div>
        `;
      }).join('')
    : emptyState('No hay ventas en espera.');
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const lineDiscountTotal = state.cart.reduce((sum, item) => {
    const lineGross = item.price * item.quantity;
    return sum + clamp(safeNumber(item.lineDiscount), 0, lineGross);
  }, 0);
  const subtotalAfterLineDiscount = Math.max(0, subtotal - lineDiscountTotal);
  const discountValue = safeNumber(elements.discountValue.value);
  const discountAmount = clamp(elements.discountType.value === 'percent' ? subtotalAfterLineDiscount * (discountValue / 100) : discountValue, 0, subtotalAfterLineDiscount);
  const taxableBase = Math.max(0, subtotalAfterLineDiscount - discountAmount);
  const taxAmount = taxableBase * (safeNumber(state.settings.taxRate) / 100);
  const total = taxableBase + taxAmount;
  const totalCost = state.cart.reduce((sum, item) => sum + (item.cost * item.quantity), 0);
  const profit = total - totalCost;
  return { subtotal, lineDiscountTotal, discountAmount, taxAmount, total, totalCost, profit };
}

function addToCart(productId, amount = 1) {
  const product = getProductById(productId);
  if (!product) return;
  const requested = Math.max(1, Math.round(safeNumber(amount || 1)));
  const existing = state.cart.find((item) => item.productId === productId);
  const currentQuantity = existing ? existing.quantity : 0;
  if (currentQuantity + requested > product.stock) {
    alert(`Stock insuficiente para ${product.name}. Disponible: ${product.stock}`);
    return;
  }
  if (existing) {
    existing.quantity += requested;
  } else {
    state.cart.push({
      id: uid('cart'),
      productId: product.id,
      name: product.name,
      barcode: product.barcode,
      category: product.category,
      price: safeNumber(product.price),
      cost: safeNumber(product.cost),
      quantity: requested,
      lineDiscount: 0,
      unit: product.unit || 'unidad'
    });
  }
  persist();
  renderCart();
}

function incrementCartItem(productId) {
  addToCart(productId, 1);
}

function decrementCartItem(productId) {
  const item = state.cart.find((entry) => entry.productId === productId);
  if (!item) return;
  if (item.quantity <= 1) {
    removeCartItem(productId);
    return;
  }
  item.quantity -= 1;
  persist();
  renderCart();
}

function setCartQuantity(productId, value) {
  const item = state.cart.find((entry) => entry.productId === productId);
  const product = getProductById(productId);
  if (!item || !product) return;
  const quantity = Math.max(1, Math.round(safeNumber(value || 1)));
  if (quantity > product.stock) {
    alert(`No puedes vender mas de ${product.stock} unidades de ${product.name}.`);
    renderCart();
    return;
  }
  item.quantity = quantity;
  item.lineDiscount = clamp(item.lineDiscount, 0, item.price * item.quantity);
  persist();
  renderCart();
}

function setLineDiscount(productId, value) {
  const item = state.cart.find((entry) => entry.productId === productId);
  if (!item) return;
  item.lineDiscount = clamp(safeNumber(value), 0, item.price * item.quantity);
  persist();
  renderCart();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((item) => item.productId !== productId);
  persist();
  renderCart();
}

function clearCart(skipConfirm = false) {
  const executeClearCart = () => {
    state.cart = [];
    elements.customerSelect.value = 'walkin';
    elements.saleMode.value = 'contado';
    elements.paymentMethod.value = 'efectivo';
    if (elements.mixedMethod) elements.mixedMethod.value = 'tarjeta';
    if (elements.mixedAmount) elements.mixedAmount.value = '';
    elements.discountType.value = 'amount';
    elements.discountValue.value = '';
    elements.cashReceived.value = '';
    elements.customerName.value = '';
    if (elements.tableNumber) elements.tableNumber.value = '';
    persist();
    renderCart();
  };

  if (!skipConfirm && state.cart.length) {
    requestActionConfirmation({
      title: 'Vaciar carrito',
      eyebrow: 'Ventas',
      message: 'Se vaciara el carrito actual.',
      confirmLabel: 'Vaciar',
      onConfirm: () => {
        executeClearCart();
        return true;
      }
    });
    return;
  }

  executeClearCart();
}

function saveCurrentHold() {
  if (!state.cart.length) {
    alert('No hay productos en el carrito para guardar en HOLD.');
    return;
  }
  const totals = getCartTotals();
  const holdNumber = formatDocumentNumber('HOLD', nextCounter('hold'));
  const hold = {
    id: uid('hold'),
    number: holdNumber,
    createdAt: new Date().toISOString(),
    customerId: elements.customerSelect.value,
    sellerId: elements.sellerSelect.value,
    saleMode: elements.saleMode.value,
    paymentMethod: elements.paymentMethod.value,
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    cashReceived: safeNumber(elements.cashReceived.value),
    note: elements.customerName.value.trim(),
    total: totals.total,
    preview: state.cart.map((item) => `${item.name} x${item.quantity}`).slice(0, 3).join(', '),
    items: deepClone(state.cart)
  };
  state.holds.push(hold);
  addLog('Venta enviada a HOLD', hold.number);
  clearCart(true);
  persist();
  render();
}

function loadHold(holdId) {
  const hold = state.holds.find((entry) => entry.id === holdId);
  if (!hold) return;
  if (state.cart.length && !confirm('Hay una venta en curso. ¿Deseas reemplazarla por el HOLD seleccionado?')) return;

  state.cart = deepClone(hold.items);
  state.holds = state.holds.filter((entry) => entry.id !== holdId);
  render();
  elements.customerSelect.value = state.customers.some((customer) => customer.id === hold.customerId) ? hold.customerId : 'walkin';
  elements.sellerSelect.value = state.users.some((user) => user.id === hold.sellerId) ? hold.sellerId : state.settings.activeUserId;
  elements.saleMode.value = hold.saleMode || 'contado';
  elements.paymentMethod.value = hold.paymentMethod || 'efectivo';
  if (elements.mixedMethod) elements.mixedMethod.value = hold.mixedMethod || 'tarjeta';
  if (elements.mixedAmount) elements.mixedAmount.value = hold.mixedAmount || '';
  elements.discountType.value = hold.discountType || 'amount';
  elements.discountValue.value = hold.discountValue || '';
  elements.cashReceived.value = hold.cashReceived || '';
  elements.customerName.value = hold.note || '';
  addLog('HOLD recuperado', hold.number);
  switchView('ventas');
  persist();
  renderCart();
}

function deleteHold(holdId) {
  const hold = state.holds.find((entry) => entry.id === holdId);
  if (!hold) return;
  if (!confirm(`Se eliminara ${hold.number}. ¿Continuar?`)) return;
  state.holds = state.holds.filter((entry) => entry.id !== holdId);
  addLog('HOLD eliminado', hold.number);
  persist();
  renderCart();
}
function checkout() {
  if (!state.cart.length) {
    alert('Agrega productos antes de cobrar.');
    return;
  }

  const totals = getCartTotals();
  const customer = getCustomerById(elements.customerSelect.value) || defaultCustomer();
  const seller = getUserById(elements.sellerSelect.value) || getActiveUser();
  const saleMode = elements.saleMode.value;
  const paymentMethod = saleMode === 'credito' ? 'credito' : elements.paymentMethod.value;
  const note = elements.customerName.value.trim();
  const openShiftRecord = getOpenShift();

  if (saleMode === 'credito') {
    if (customer.id === 'walkin') {
      alert('Para vender al credito debes seleccionar un cliente registrado.');
      return;
    }
    const availableCredit = Math.max(0, safeNumber(customer.creditLimit) - safeNumber(customer.balance));
    if (totals.total > availableCredit) {
      alert(`Credito insuficiente. Disponible para ${customer.name}: ${formatCurrency(availableCredit)}`);
      return;
    }
  }

  if (saleMode === 'contado' && paymentMethod === 'efectivo' && !openShiftRecord) {
    alert('Abre un turno antes de registrar ventas en efectivo.');
    return;
  }

  let cashReceived = 0;
  let changeAmount = 0;
  if (saleMode === 'contado' && paymentMethod === 'efectivo') {
    cashReceived = safeNumber(elements.cashReceived.value);
    if (cashReceived < totals.total) {
      alert('El efectivo recibido no cubre el total de la venta.');
      return;
    }
    changeAmount = cashReceived - totals.total;
  }

  for (const item of state.cart) {
    const product = getProductById(item.productId);
    if (!product) {
      alert(`El producto ${item.name} ya no existe en inventario.`);
      return;
    }
    if (item.quantity > product.stock) {
      alert(`Stock insuficiente para ${product.name}.`);
      return;
    }
  }

  const saleNumber = formatDocumentNumber('VENTA', nextCounter('sale'));
  const businessSnapshot = {
    businessName: state.settings.businessName,
    address: state.settings.address,
    phone: state.settings.phone,
    receiptFooter: state.settings.receiptFooter,
    taxRate: safeNumber(state.settings.taxRate),
    accentColor: normalizeColor(state.settings.accentColor),
    logoDataUrl: state.settings.logoDataUrl || '',
    currencyCode: state.settings.currencyCode,
    currencyLocale: state.settings.currencyLocale
  };

  const items = state.cart.map((item) => {
    const lineGross = item.price * item.quantity;
    const lineDiscount = clamp(item.lineDiscount, 0, lineGross);
    const lineTotal = lineGross - lineDiscount;
    const product = getProductById(item.productId);
    return { productId: item.productId, name: item.name, category: item.category || product?.category || 'General', barcode: item.barcode, quantity: item.quantity, price: item.price, cost: item.cost, lineDiscount, subtotal: lineTotal, unit: item.unit || 'unidad' };
  });

  items.forEach((line) => {
    const product = getProductById(line.productId);
    product.stock = Math.max(0, product.stock - line.quantity);
    addStockMovement({ productId: product.id, productName: product.name, type: 'venta', quantity: -line.quantity, userName: seller.name, reference: saleNumber, note: `Venta ${saleNumber}` });
  });

  const pointsEarned = Math.floor(totals.total / 100);
  if (customer.id !== 'walkin') {
    customer.points = safeNumber(customer.points) + pointsEarned;
    if (saleMode === 'credito') customer.balance = safeNumber(customer.balance) + totals.total;
  }

  const sale = {
    id: uid('sale'),
    number: saleNumber,
    createdAt: new Date().toISOString(),
    customerId: customer.id,
    customerName: customer.id === 'walkin' && note ? note : customer.name,
    sellerId: seller.id,
    sellerName: seller.name,
    saleMode,
    paymentMethod,
    cashReceived,
    changeAmount,
    note,
    items,
    subtotal: totals.subtotal,
    lineDiscountAmount: totals.lineDiscountTotal,
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    discountAmount: totals.discountAmount,
    taxRate: safeNumber(state.settings.taxRate),
    taxAmount: totals.taxAmount,
    total: totals.total,
    totalCost: totals.totalCost,
    profit: totals.profit,
    pointsEarned,
    shiftId: openShiftRecord ? openShiftRecord.id : '',
    shiftNumber: openShiftRecord ? openShiftRecord.number : '',
    status: 'completed',
    businessSnapshot
  };

  state.sales.push(sale);
  state.settings.lastTicketSaleId = sale.id;
  addLog('Venta registrada', `${sale.number} · ${formatCurrency(sale.total)}`);
  clearCart(true);
  persist();
  render();
  printSaleTicket(sale.id);
}

function renderCustomers() {
  const query = normalizeText(elements.customerSearch.value);
  const customers = [...state.customers].filter((customer) => normalizeText(`${customer.name} ${customer.phone} ${customer.email} ${customer.address} ${customer.notes || ''}`).includes(query));

  elements.customersList.innerHTML = customers.length
    ? customers.map((customer) => `
        <div class="client-row">
          <div>
            <strong>${escapeHtml(customer.name)}</strong>
            <div class="muted">${escapeHtml(customer.phone || customer.email || customer.address || 'Sin contacto')}</div>
            ${customer.notes ? `<div class="muted">Nota: ${escapeHtml(customer.notes)}</div>` : ''}
          </div>
          <span class="badge soft">Limite ${formatCurrency(customer.creditLimit)}</span>
          <span class="badge ${customer.balance > 0 ? 'danger' : 'soft'}">Saldo ${formatCurrency(customer.balance)}</span>
          <span class="badge soft">Puntos ${customer.points}</span>
          <button class="small-btn soft" onclick="omegaPos.showCustomerHistory('${customer.id}')">Historial</button>
          <div class="inline-tools">
            <button class="small-btn" onclick="omegaPos.editCustomer('${customer.id}')">Editar</button>
            ${customer.isDefault ? '<span class="badge soft">Base</span>' : `<button class="small-btn danger" onclick="omegaPos.deleteCustomer('${customer.id}')">Eliminar</button>`}
          </div>
        </div>
      `).join('')
    : emptyState('No hay clientes registrados.');
}

function renderReceivables() {
  const clientsWithBalance = [...state.customers].filter((customer) => safeNumber(customer.balance) > 0).sort((a, b) => b.balance - a.balance);
  elements.receivablesList.innerHTML = clientsWithBalance.length
    ? clientsWithBalance.map((customer) => `
        <div class="receivable-row">
          <div>
            <strong>${escapeHtml(customer.name)}</strong>
            <div class="muted">Disponible ${formatCurrency(Math.max(0, customer.creditLimit - customer.balance))}</div>
          </div>
          <span class="badge danger">${formatCurrency(customer.balance)}</span>
          <span class="badge soft">Puntos ${customer.points}</span>
          <button class="small-btn soft" onclick="omegaPos.collectReceivable('${customer.id}')">Abonar</button>
          <button class="small-btn" onclick="omegaPos.showCustomerHistory('${customer.id}')">Ver</button>
        </div>
      `).join('')
    : emptyState('No hay cuentas por cobrar pendientes.');
}

function saveCustomerFromForm(event) {
  event.preventDefault();
  const id = elements.customerId.value.trim();
  const payload = { id: id || uid('customer'), name: elements.customerNameField.value.trim(), phone: elements.customerPhoneField.value.trim(), email: elements.customerEmailField.value.trim(), address: elements.customerAddressField.value.trim(), notes: elements.customerNotesField ? elements.customerNotesField.value.trim() : '', creditLimit: safeNumber(elements.customerCreditLimitField.value), points: 0, balance: 0, isDefault: false };
  if (!payload.name) {
    alert('El cliente necesita al menos un nombre.');
    return;
  }
  const existing = state.customers.find((customer) => customer.id === payload.id);
  if (existing) {
    existing.name = payload.name;
    existing.phone = payload.phone;
    existing.email = payload.email;
    existing.address = payload.address;
    existing.notes = payload.notes;
    existing.creditLimit = payload.creditLimit;
    addLog('Cliente actualizado', existing.name);
  } else {
    state.customers.push(payload);
    addLog('Cliente creado', payload.name);
  }
  resetCustomerFormState();
  persist();
  render();
}

function editCustomer(customerId) {
  const customer = getCustomerById(customerId);
  if (!customer) return;
  elements.customerId.value = customer.id;
  elements.customerNameField.value = customer.name;
  elements.customerPhoneField.value = customer.phone;
  elements.customerEmailField.value = customer.email;
  elements.customerAddressField.value = customer.address;
  if (elements.customerNotesField) elements.customerNotesField.value = customer.notes || '';
  elements.customerCreditLimitField.value = customer.creditLimit;
  switchView('clientes');
}

function deleteCustomer(customerId) {
  const customer = getCustomerById(customerId);
  if (!customer || customer.isDefault) return;
  if (safeNumber(customer.balance) > 0) {
    alert('No puedes eliminar un cliente con saldo pendiente.');
    return;
  }
  if (!confirm(`Eliminar cliente ${customer.name}?`)) return;
  state.customers = state.customers.filter((entry) => entry.id !== customerId);
  addLog('Cliente eliminado', customer.name);
  persist();
  render();
}

function resetCustomerFormState() {
  elements.customerForm.reset();
  elements.customerId.value = '';
  elements.customerCreditLimitField.value = '';
  if (elements.customerNotesField) elements.customerNotesField.value = '';
}

function showCustomerHistory(customerId) {
  const customer = getCustomerById(customerId);
  if (!customer) return;
  const sales = state.sales.filter((sale) => sale.customerId === customerId).sort(sortByDateDesc('createdAt')).slice(0, 10);
  const summary = sales.length ? sales.map((sale) => `${sale.number} | ${formatDateTime(sale.createdAt)} | ${sale.status === 'returned' ? 'Devuelta' : formatCurrency(sale.total)}`).join('\n') : 'Sin compras registradas';
  const note = customer.notes ? `Notas: ${customer.notes}` : 'Notas: -';
  alert(`${customer.name}\n${note}\nSaldo: ${formatCurrency(customer.balance)}\nPuntos: ${customer.points}\n\nUltimas ventas:\n${summary}`);
}

function collectReceivable(customerId) {
  const customer = getCustomerById(customerId);
  if (!customer || customer.balance <= 0) return;
  const raw = prompt(`Saldo pendiente de ${customer.name}: ${formatCurrency(customer.balance)}\nMonto a abonar:`);
  if (raw === null) return;
  const amount = clamp(safeNumber(raw), 0, customer.balance);
  if (!amount) {
    alert('Ingresa un monto valido.');
    return;
  }
  customer.balance = Math.max(0, customer.balance - amount);
  state.receivablePayments.push({ id: uid('rx'), customerId, customerName: customer.name, amount, createdAt: new Date().toISOString(), userName: getActiveUser().name });
  addLog('Abono a cuenta por cobrar', `${customer.name} · ${formatCurrency(amount)}`);
  persist();
  render();
}
function renderSuppliers() {
  const query = normalizeText(elements.supplierSearch.value);
  const suppliers = [...state.suppliers].filter((supplier) => normalizeText(`${supplier.name} ${supplier.contact} ${supplier.phone}`).includes(query));

  elements.suppliersList.innerHTML = suppliers.length
    ? suppliers.map((supplier) => `
        <div class="supplier-row">
          <div>
            <strong>${escapeHtml(supplier.name)}</strong>
            <div class="muted">${escapeHtml(supplier.contact || supplier.phone || supplier.address || 'Sin contacto')}</div>
          </div>
          <span class="badge soft">${getSupplierPurchaseCount(supplier.id)} compra(s)</span>
          <button class="small-btn" onclick="omegaPos.editSupplier('${supplier.id}')">Editar</button>
          <button class="small-btn danger" onclick="omegaPos.deleteSupplier('${supplier.id}')">Eliminar</button>
        </div>
      `).join('')
    : emptyState('No hay proveedores registrados.');
}

function saveSupplierFromForm(event) {
  event.preventDefault();
  const id = elements.supplierId.value.trim();
  const payload = { id: id || uid('supplier'), name: elements.supplierNameField.value.trim(), contact: elements.supplierContactField.value.trim(), phone: elements.supplierPhoneField.value.trim(), address: elements.supplierAddressField.value.trim() };
  if (!payload.name) {
    alert('El proveedor necesita nombre.');
    return;
  }
  const existing = state.suppliers.find((supplier) => supplier.id === payload.id);
  if (existing) {
    Object.assign(existing, payload);
    addLog('Proveedor actualizado', existing.name);
  } else {
    state.suppliers.push(payload);
    addLog('Proveedor creado', payload.name);
  }
  resetSupplierFormState();
  persist();
  render();
}

function editSupplier(supplierId) {
  const supplier = getSupplierById(supplierId);
  if (!supplier) return;
  elements.supplierId.value = supplier.id;
  elements.supplierNameField.value = supplier.name;
  elements.supplierContactField.value = supplier.contact;
  elements.supplierPhoneField.value = supplier.phone;
  elements.supplierAddressField.value = supplier.address;
  switchView('compras');
}

function deleteSupplier(supplierId) {
  const supplier = getSupplierById(supplierId);
  if (!supplier) return;
  const hasPending = state.purchases.some((purchase) => purchase.supplierId === supplierId && safeNumber(purchase.balance) > 0);
  if (hasPending) {
    alert('No puedes eliminar un proveedor con cuentas por pagar pendientes.');
    return;
  }
  if (!confirm(`Eliminar proveedor ${supplier.name}?`)) return;
  state.suppliers = state.suppliers.filter((entry) => entry.id !== supplierId);
  addLog('Proveedor eliminado', supplier.name);
  persist();
  render();
}

function resetSupplierFormState() {
  elements.supplierForm.reset();
  elements.supplierId.value = '';
}

function savePurchaseFromForm(event) {
  event.preventDefault();
  const supplier = getSupplierById(elements.purchaseSupplierSelect.value);
  const product = getProductById(elements.purchaseProductSelect.value);
  const quantity = Math.max(1, Math.round(safeNumber(elements.purchaseQuantity.value)));
  const unitCost = safeNumber(elements.purchaseCost.value);
  const paymentType = elements.purchasePaymentType.value;
  const note = elements.purchaseNote.value.trim();
  const user = getActiveUser();

  if (!supplier || !product) {
    alert('Selecciona proveedor y producto.');
    return;
  }
  if (!quantity || !unitCost) {
    alert('La compra necesita cantidad y costo validos.');
    return;
  }

  const purchaseNumber = formatDocumentNumber('COMPRA', nextCounter('purchase'));
  const total = quantity * unitCost;
  product.stock += quantity;
  product.cost = unitCost;

  const purchase = {
    id: uid('purchase'),
    number: purchaseNumber,
    createdAt: new Date().toISOString(),
    supplierId: supplier.id,
    supplierName: supplier.name,
    productId: product.id,
    productName: product.name,
    quantity,
    unitCost,
    total,
    paymentType,
    balance: paymentType === 'credito' ? total : 0,
    status: paymentType === 'credito' ? 'pendiente' : 'pagado',
    note,
    userName: user.name
  };

  state.purchases.push(purchase);
  addStockMovement({ productId: product.id, productName: product.name, type: 'compra', quantity, userName: user.name, reference: purchaseNumber, note: note || `Compra a ${supplier.name}` });
  addLog('Compra registrada', `${purchaseNumber} · ${formatCurrency(total)}`);

  elements.purchaseQuantity.value = '';
  elements.purchaseCost.value = '';
  elements.purchaseNote.value = '';
  persist();
  render();
}

function renderPayables() {
  const pending = [...state.purchases].filter((purchase) => safeNumber(purchase.balance) > 0).sort(sortByDateDesc('createdAt'));
  elements.payablesList.innerHTML = pending.length
    ? pending.map((purchase) => `
        <div class="receivable-row">
          <div>
            <strong>${escapeHtml(purchase.number)}</strong>
            <div class="muted">${escapeHtml(purchase.supplierName)} · ${escapeHtml(purchase.productName)}</div>
          </div>
          <span class="badge danger">${formatCurrency(purchase.balance)}</span>
          <span class="badge soft">Total ${formatCurrency(purchase.total)}</span>
          <button class="small-btn soft" onclick="omegaPos.payPurchaseBalance('${purchase.id}')">Abonar</button>
          <button class="small-btn" onclick="omegaPos.showPurchaseDetail('${purchase.id}')">Ver</button>
        </div>
      `).join('')
    : emptyState('No hay cuentas por pagar pendientes.');
}

function payPurchaseBalance(purchaseId) {
  const purchase = state.purchases.find((entry) => entry.id === purchaseId);
  if (!purchase || purchase.balance <= 0) return;
  const raw = prompt(`Saldo pendiente de ${purchase.number}: ${formatCurrency(purchase.balance)}\nMonto a abonar:`);
  if (raw === null) return;
  const amount = clamp(safeNumber(raw), 0, purchase.balance);
  if (!amount) {
    alert('Ingresa un monto valido.');
    return;
  }
  purchase.balance = Math.max(0, purchase.balance - amount);
  purchase.status = purchase.balance > 0 ? 'pendiente' : 'pagado';
  state.payablePayments.push({ id: uid('px'), purchaseId, supplierName: purchase.supplierName, amount, createdAt: new Date().toISOString(), userName: getActiveUser().name });
  addLog('Abono a cuenta por pagar', `${purchase.number} · ${formatCurrency(amount)}`);
  persist();
  render();
}

function renderPurchases() {
  const purchases = [...state.purchases].sort(sortByDateDesc('createdAt'));
  elements.purchasesHistory.innerHTML = purchases.length
    ? purchases.map((purchase) => `
        <div class="purchase-row">
          <div>
            <strong>${escapeHtml(purchase.number)}</strong>
            <div class="muted">${formatDateTime(purchase.createdAt)} · ${escapeHtml(purchase.supplierName)}</div>
          </div>
          <span class="badge soft">${purchase.quantity} x ${formatCurrency(purchase.unitCost)}</span>
          <span class="badge ${purchase.balance > 0 ? 'danger' : 'soft'}">${escapeHtml(purchase.status)}</span>
          <div class="muted">${escapeHtml(purchase.note || purchase.productName)}</div>
          <button class="small-btn" onclick="omegaPos.showPurchaseDetail('${purchase.id}')">Detalle</button>
        </div>
      `).join('')
    : emptyState('Todavia no hay compras registradas.');
}

function showPurchaseDetail(purchaseId) {
  const purchase = state.purchases.find((entry) => entry.id === purchaseId);
  if (!purchase) return;
  showInfoDialog('Detalle de compra', `
    <div class="dialog-detail-grid">
      <div class="dialog-detail-card"><span>Compra</span><strong>${escapeHtml(purchase.number)}</strong></div>
      <div class="dialog-detail-card"><span>Proveedor</span><strong>${escapeHtml(purchase.supplierName)}</strong></div>
      <div class="dialog-detail-card"><span>Producto</span><strong>${escapeHtml(purchase.productName)}</strong></div>
      <div class="dialog-detail-card"><span>Cantidad</span><strong>${escapeHtml(String(purchase.quantity))}</strong></div>
      <div class="dialog-detail-card"><span>Costo unitario</span><strong>${escapeHtml(formatCurrency(purchase.unitCost))}</strong></div>
      <div class="dialog-detail-card"><span>Total</span><strong>${escapeHtml(formatCurrency(purchase.total))}</strong></div>
      <div class="dialog-detail-card"><span>Saldo</span><strong>${escapeHtml(formatCurrency(purchase.balance))}</strong></div>
      <div class="dialog-detail-card"><span>Estado</span><strong>${escapeHtml(purchase.status)}</strong></div>
    </div>
    <div class="permission-note">Nota: ${escapeHtml(purchase.note || 'Sin nota')}</div>
  `, 'Compras');
}

function renderInventory() {
  const query = normalizeText(elements.inventorySearch.value);
  const products = [...state.products]
    .filter((product) => normalizeText(`${product.name} ${product.category} ${product.barcode} ${product.sku || ''} ${product.lotCode || ''}`).includes(query))
    .sort((a, b) => {
      const aLow = a.stock <= a.minStock ? 0 : 1;
      const bLow = b.stock <= b.minStock ? 0 : 1;
      if (aLow !== bLow) return aLow - bLow;
      return a.name.localeCompare(b.name, 'es');
    });

  elements.inventoryTable.innerHTML = products.length
    ? products.map((product) => {
        const isLow = product.stock <= product.minStock;
        const lotLabel = state.settings?.lotTrackingEnabled && product.lotCode ? ` · Lote ${escapeHtml(product.lotCode)}` : '';
        const expiryLabel = getExpiryLabel(product);
        const expiryText = expiryLabel ? ` · ${escapeHtml(expiryLabel)}` : '';
        const reserved = getQuantityReservedInCart(product.id);
        const available = Math.max(0, product.stock - reserved);
        return `
          <div class="stock-row ${isLow ? 'stock-row-low' : ''}">
            <div class="stock-main">
              <div class="stock-heading">
                <strong>${escapeHtml(product.name)}</strong>
                <span class="badge soft">${escapeHtml(product.category)}</span>
              </div>
              <div class="muted">${escapeHtml(product.barcode)}${product.sku ? ` · SKU ${escapeHtml(product.sku)}` : ''} · ${escapeHtml(product.unit || 'unidad')}${lotLabel}${expiryText}</div>
              <div class="stock-submeta">
                <span class="badge soft">Disponible ${available}</span>
                ${reserved ? `<span class="badge soft">Reservado ${reserved}</span>` : ''}
                ${expiryLabel ? `<span class="badge ${isLow ? 'danger' : 'soft'}">${escapeHtml(expiryLabel)}</span>` : ''}
              </div>
            </div>
            <div class="stock-metrics">
              <div class="metric-pill">
                <span>Precio</span>
                <strong>${formatCurrency(product.price)}</strong>
              </div>
              <div class="metric-pill">
                <span>Costo</span>
                <strong>${formatCurrency(product.cost)}</strong>
              </div>
              <div class="metric-pill ${isLow ? 'danger' : ''}">
                <span>Stock</span>
                <strong>${product.stock}</strong>
                <small>Min ${product.minStock}</small>
              </div>
            </div>
            <div class="row-actions stock-actions">
              <button class="small-btn" onclick="omegaPos.editProduct('${product.id}')">Editar</button>
              <button class="small-btn soft" onclick="omegaPos.adjustProductStock('${product.id}')">Stock</button>
              <button class="small-btn danger" onclick="omegaPos.deleteProduct('${product.id}')">Eliminar</button>
            </div>
          </div>
        `;
      }).join('')
    : emptyState('No hay productos para mostrar.');
}

function saveProductFromForm(event) {
  event.preventDefault();
  const id = elements.productId.value.trim();
  const barcode = elements.productBarcode.value.trim() || generateBarcode();
  const sku = elements.productSku ? elements.productSku.value.trim() : '';
  const unit = elements.productUnit ? elements.productUnit.value.trim() : '';
  const lotCode = elements.productLot ? elements.productLot.value.trim() : '';
  const expiryDate = elements.productExpiry ? elements.productExpiry.value : '';
  const payload = { id: id || uid('product'), name: elements.productName.value.trim(), category: elements.productCategory.value.trim(), barcode, sku, unit: unit || 'unidad', lotCode, expiryDate, price: safeNumber(elements.productPrice.value), cost: safeNumber(elements.productCost.value), stock: Math.max(0, Math.round(safeNumber(elements.productStock.value))), minStock: Math.max(0, Math.round(safeNumber(elements.productMinStock.value))) };
  if (!payload.name || !payload.category) {
    alert('Completa nombre y categoria del producto.');
    return;
  }
  if (state.products.some((product) => product.barcode === barcode && product.id !== payload.id)) {
    alert('Ese codigo de barras ya esta siendo usado por otro producto.');
    return;
  }
  if (sku && state.products.some((product) => product.sku === sku && product.id !== payload.id)) {
    alert('Ese SKU ya esta siendo usado por otro producto.');
    return;
  }
  const existing = state.products.find((product) => product.id === payload.id);
  if (existing) {
    const previousStock = existing.stock;
    Object.assign(existing, payload);
    const delta = payload.stock - previousStock;
    if (delta !== 0) addStockMovement({ productId: existing.id, productName: existing.name, type: 'ajuste', quantity: delta, userName: getActiveUser().name, reference: 'AJUSTE', note: 'Cambio manual desde formulario' });
    addLog('Producto actualizado', existing.name);
  } else {
    state.products.push(payload);
    if (payload.stock > 0) addStockMovement({ productId: payload.id, productName: payload.name, type: 'inicio', quantity: payload.stock, userName: getActiveUser().name, reference: 'ALTA', note: 'Inventario inicial' });
    addLog('Producto creado', payload.name);
  }
  resetProductFormState();
  persist();
  render();
}

function editProduct(productId) {
  const product = getProductById(productId);
  if (!product) return;
  elements.productId.value = product.id;
  elements.productName.value = product.name;
  elements.productCategory.value = product.category;
  elements.productBarcode.value = product.barcode;
  if (elements.productSku) elements.productSku.value = product.sku || '';
  if (elements.productUnit) elements.productUnit.value = product.unit || 'unidad';
  if (elements.productLot) elements.productLot.value = product.lotCode || '';
  if (elements.productExpiry) elements.productExpiry.value = product.expiryDate || '';
  elements.productPrice.value = product.price;
  elements.productCost.value = product.cost;
  elements.productStock.value = product.stock;
  elements.productMinStock.value = product.minStock;
  switchView('inventario');
}

function deleteProduct(productId) {
  const product = getProductById(productId);
  if (!product) return;
  if (!confirm(`Eliminar producto ${product.name}?`)) return;
  state.products = state.products.filter((entry) => entry.id !== productId);
  state.cart = state.cart.filter((entry) => entry.productId !== productId);
  addLog('Producto eliminado', product.name);
  persist();
  render();
}

function adjustProductStock(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const raw = prompt(`Stock actual de ${product.name}: ${product.stock}\nIngresa ajuste en unidades (usa negativo para restar):`, '0');
  if (raw === null) return;
  const delta = Math.round(safeNumber(raw));
  if (!delta) return;
  if (product.stock + delta < 0) {
    alert('El ajuste dejaria el stock en negativo.');
    return;
  }
  product.stock += delta;
  addStockMovement({ productId: product.id, productName: product.name, type: 'ajuste', quantity: delta, userName: getActiveUser().name, reference: 'AJUSTE', note: 'Ajuste manual rapido' });
  addLog('Stock ajustado', `${product.name} · ${delta > 0 ? '+' : ''}${delta}`);
  persist();
  render();
}

function resetProductFormState() {
  elements.productForm.reset();
  elements.productId.value = '';
  elements.productBarcode.value = '';
  if (elements.productSku) elements.productSku.value = '';
  if (elements.productUnit) elements.productUnit.value = '';
  if (elements.productLot) elements.productLot.value = '';
  if (elements.productExpiry) elements.productExpiry.value = '';
}

function getReportFilter() {
  const rawStart = elements.salesFilterStart ? elements.salesFilterStart.value : '';
  const rawEnd = elements.salesFilterEnd ? elements.salesFilterEnd.value : '';
  const rawMonth = elements.salesFilterMonth ? elements.salesFilterMonth.value : '';
  let start = rawStart;
  let end = rawEnd;
  if (start && end && start > end) {
    [start, end] = [end, start];
  }
  const isInRange = (isoDate) => {
    if (!isoDate) return false;
    const dateKey = isoDate.slice(0, 10);
    const monthKey = isoDate.slice(0, 7);
    if (rawMonth) return monthKey === rawMonth;
    if (start && dateKey < start) return false;
    if (end && dateKey > end) return false;
    return true;
  };
  return { rawStart, rawEnd, rawMonth, start, end, isInRange };
}

function renderReports() {
  const { isInRange } = getReportFilter();

  const visibleSales = [...state.sales].filter((sale) => isInRange(sale.createdAt)).sort(sortByDateDesc('createdAt'));
  const activeSales = getActiveSales().filter((sale) => isInRange(sale.createdAt));
  const returnsVisible = state.returns.filter((entry) => isInRange(entry.createdAt));
  const inventoryValue = state.products.reduce((sum, product) => sum + (safeNumber(product.cost) * safeNumber(product.stock)), 0);
  const byProduct = new Map();
  activeSales.flatMap((sale) => sale.items).forEach((item) => {
    const bucket = byProduct.get(item.name) || { name: item.name, quantity: 0, total: 0 };
    bucket.quantity += item.quantity;
    bucket.total += safeNumber(item.subtotal);
    byProduct.set(item.name, bucket);
  });
  const bestProduct = [...byProduct.values()].sort((a, b) => b.quantity - a.quantity)[0];
  const summaryRows = [
    ['Ventas activas', String(activeSales.length)],
    ['Facturacion total', formatCurrency(sumBy(activeSales, 'total'))],
    ['Valor inventario', formatCurrency(inventoryValue)],
    ['Ganancia estimada', formatCurrency(sumBy(activeSales, 'profit'))],
    ['Ticket promedio', formatCurrency(activeSales.length ? sumBy(activeSales, 'total') / activeSales.length : 0)],
    ['Devoluciones', String(returnsVisible.length)],
    ['Producto mas vendido', bestProduct ? `${bestProduct.name} (${bestProduct.quantity})` : 'Sin datos']
  ];

  elements.reportSummary.innerHTML = summaryRows.map(([label, value]) => `
    <div class="summary-row">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `).join('');

  elements.salesHistory.innerHTML = visibleSales.length
    ? visibleSales.map((sale) => `
        <div class="sales-row">
          <div>
            <strong>${escapeHtml(sale.number)}</strong>
            <div class="muted">${escapeHtml(sale.customerName || 'Consumidor final')} · ${sale.items.length} item(s)</div>
          </div>
          <span>${formatDateTime(sale.createdAt)}</span>
          <span>${escapeHtml(sale.sellerName || 'Sin vendedor')}</span>
          <span class="badge ${sale.status === 'returned' ? 'danger' : 'soft'}">${sale.status === 'returned' ? 'Devuelta' : formatCurrency(sale.total)}</span>
          <button class="small-btn soft" onclick="omegaPos.showSaleDetail('${sale.id}')">Detalle</button>
          <div class="inline-tools">
            <button class="small-btn" onclick="omegaPos.printSaleTicket('${sale.id}')">Ticket</button>
            ${sale.status === 'returned' ? '<span class="badge danger">Finalizada</span>' : `<button class="small-btn danger" onclick="omegaPos.returnSale('${sale.id}')">Devolver</button>`}
          </div>
        </div>
      `).join('')
    : emptyState('No hay ventas para el filtro seleccionado.');

  const paymentLabel = (sale) => {
    if (sale.paymentMethod === 'mixto') {
      const detail = sale.mixedMethod === 'transferencia' ? 'Transferencia' : 'Tarjeta';
      return `Mixto + ${detail}`;
    }
    if (sale.paymentMethod === 'transferencia') return 'Transferencia';
    if (sale.paymentMethod === 'tarjeta') return 'Tarjeta';
    if (sale.paymentMethod === 'efectivo') return 'Efectivo';
    if (sale.paymentMethod === 'credito') return 'Credito';
    return sale.paymentMethod || 'Sin metodo';
  };

  if (elements.salesByMethod) {
    const byMethod = new Map();
    activeSales.forEach((sale) => {
      const label = paymentLabel(sale);
      const bucket = byMethod.get(label) || { label, total: 0, count: 0 };
      bucket.total += safeNumber(sale.total);
      bucket.count += 1;
      byMethod.set(label, bucket);
    });
    const methodRows = [...byMethod.values()].sort((a, b) => b.total - a.total);
    elements.salesByMethod.innerHTML = methodRows.length
      ? methodRows.map((entry) => `
          <div class="summary-row">
            <span>${escapeHtml(entry.label)} · ${entry.count} venta(s)</span>
            <strong>${formatCurrency(entry.total)}</strong>
          </div>
        `).join('')
      : emptyState('No hay ventas para este rango.');
  }

  if (elements.salesBySeller) {
    const bySeller = new Map();
    activeSales.forEach((sale) => {
      const label = sale.sellerName || 'Sin vendedor';
      const bucket = bySeller.get(label) || { label, total: 0, count: 0 };
      bucket.total += safeNumber(sale.total);
      bucket.count += 1;
      bySeller.set(label, bucket);
    });
    const sellerRows = [...bySeller.values()].sort((a, b) => b.total - a.total);
    elements.salesBySeller.innerHTML = sellerRows.length
      ? sellerRows.map((entry) => `
          <div class="summary-row">
            <span>${escapeHtml(entry.label)} · ${entry.count} venta(s)</span>
            <strong>${formatCurrency(entry.total)}</strong>
          </div>
        `).join('')
      : emptyState('No hay ventas para este rango.');
  }

  if (elements.salesByHour) {
    const byHour = new Map();
    activeSales.forEach((sale) => {
      const date = new Date(sale.createdAt);
      const hour = Number.isNaN(date.getTime()) ? null : date.getHours();
      const label = hour === null ? 'Sin hora' : `${String(hour).padStart(2, '0')}:00`;
      const bucket = byHour.get(label) || { label, total: 0, count: 0, hour: hour === null ? 99 : hour };
      bucket.total += safeNumber(sale.total);
      bucket.count += 1;
      byHour.set(label, bucket);
    });
    const hourRows = [...byHour.values()].sort((a, b) => a.hour - b.hour);
    elements.salesByHour.innerHTML = hourRows.length
      ? hourRows.map((entry) => `
          <div class="summary-row">
            <span>${escapeHtml(entry.label)} · ${entry.count} venta(s)</span>
            <strong>${formatCurrency(entry.total)}</strong>
          </div>
        `).join('')
      : emptyState('No hay ventas para este rango.');
  }

  if (elements.salesByCategory) {
    const categoryLookup = new Map(state.products.map((product) => [product.id, product.category]));
    const byCategory = new Map();
    activeSales.flatMap((sale) => sale.items).forEach((item) => {
      const category = item.category || categoryLookup.get(item.productId) || 'Sin categoria';
      const bucket = byCategory.get(category) || { label: category, total: 0, count: 0 };
      bucket.total += safeNumber(item.subtotal);
      bucket.count += 1;
      byCategory.set(category, bucket);
    });
    const categoryRows = [...byCategory.values()].sort((a, b) => b.total - a.total);
    elements.salesByCategory.innerHTML = categoryRows.length
      ? categoryRows.map((entry) => `
          <div class="summary-row">
            <span>${escapeHtml(entry.label)} · ${entry.count} item(s)</span>
            <strong>${formatCurrency(entry.total)}</strong>
          </div>
        `).join('')
      : emptyState('No hay ventas para este rango.');
  }

  elements.returnsHistory.innerHTML = returnsVisible.length
    ? [...returnsVisible].sort(sortByDateDesc('createdAt')).map((entry) => `
        <div class="summary-row">
          <div>
            <strong>${escapeHtml(entry.number)}</strong>
            <div class="muted">${formatDateTime(entry.createdAt)} · ${escapeHtml(entry.saleNumber)}</div>
          </div>
          <span class="badge danger">${formatCurrency(entry.amount)}</span>
        </div>
      `).join('')
    : emptyState('No hay devoluciones registradas.');

  elements.stockMovementsHistory.innerHTML = state.stockMovements.length
    ? [...state.stockMovements].slice(0, 18).map((movement) => `
        <div class="movement-row">
          <div>
            <strong>${escapeHtml(movement.productName)}</strong>
            <div class="muted">${escapeHtml(movement.reference || movement.type)} · ${formatDateTime(movement.createdAt)}</div>
          </div>
          <span class="badge ${movement.quantity < 0 ? 'danger' : 'soft'}">${movement.quantity > 0 ? '+' : ''}${movement.quantity}</span>
          <span>${escapeHtml(movement.type)}</span>
          <span>${escapeHtml(movement.userName || 'Sistema')}</span>
          <div class="muted">${escapeHtml(movement.note || '')}</div>
        </div>
      `).join('')
    : emptyState('Todavia no hay movimientos de inventario.');

  elements.logsHistory.innerHTML = state.logs.length
    ? [...state.logs].slice(0, 18).map((log) => `
        <div class="log-row">
          <div>
            <strong>${escapeHtml(log.action)}</strong>
            <div class="muted">${escapeHtml(log.detail || 'Sin detalle')} · ${escapeHtml(log.userName || 'Sistema')}</div>
          </div>
          <span>${formatDateTime(log.createdAt)}</span>
        </div>
      `).join('')
    : emptyState('Aun no hay logs del sistema.');
}

function showSaleDetail(saleId) {
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale) return;
  const lines = sale.items.map((item) => `${item.name} | ${item.quantity} x ${formatCurrency(item.price)} | Desc ${formatCurrency(item.lineDiscount)} | ${formatCurrency(item.subtotal)}`).join('\n');
  const isMixed = sale.paymentMethod === 'mixto';
  const mixedLabel = sale.mixedMethod === 'transferencia' ? 'Transferencia' : 'Tarjeta';
  const paymentLabel = isMixed ? `Mixto (${mixedLabel})` : sale.paymentMethod;
  const paymentDetail = isMixed
    ? `Efectivo: ${formatCurrency(sale.cashReceived || 0)}\n${mixedLabel}: ${formatCurrency(sale.mixedAmount || 0)}`
    : `Recibido: ${formatCurrency(sale.cashReceived || 0)}`;
  const changeLine = sale.saleMode === 'contado' && (sale.paymentMethod === 'efectivo' || sale.paymentMethod === 'mixto')
    ? `\nCambio: ${formatCurrency(sale.changeAmount || 0)}`
    : '';
  const noteLine = sale.note ? `\nNota: ${sale.note}` : '';
  alert(`${sale.number}\nFecha: ${formatDateTime(sale.createdAt)}\nCliente: ${sale.customerName}\nVendedor: ${sale.sellerName}\nModo: ${sale.saleMode}\nPago: ${paymentLabel}\n${paymentDetail}${changeLine}${noteLine}\n\n${lines}\n\nTotal: ${formatCurrency(sale.total)}`);
}

function returnSale(saleId) {
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale || sale.status === 'returned') return;
  if (!confirm(`Se devolvera la venta ${sale.number}. El inventario regresara a stock. ¿Continuar?`)) return;

  sale.status = 'returned';
  sale.returnedAt = new Date().toISOString();

  sale.items.forEach((item) => {
    const product = getProductById(item.productId);
    if (product) {
      product.stock += item.quantity;
      addStockMovement({ productId: product.id, productName: product.name, type: 'devolucion', quantity: item.quantity, userName: getActiveUser().name, reference: sale.number, note: 'Devolucion completa de venta' });
    }
  });

  const customer = getCustomerById(sale.customerId);
  if (customer && customer.id !== 'walkin') {
    customer.points = Math.max(0, safeNumber(customer.points) - safeNumber(sale.pointsEarned));
    if (sale.saleMode === 'credito') customer.balance = Math.max(0, safeNumber(customer.balance) - safeNumber(sale.total));
  }

  const returnNumber = formatDocumentNumber('DEV', nextCounter('return'));
  const cashPortion = getCashInFromSale(sale);
  state.returns.push({ id: uid('return'), number: returnNumber, saleId: sale.id, saleNumber: sale.number, amount: sale.total, cashPortion, createdAt: sale.returnedAt, userName: getActiveUser().name });
  addLog('Venta devuelta', `${sale.number} · ${formatCurrency(sale.total)}`);
  persist();
  render();
}
function renderUsers() {
  elements.usersList.innerHTML = state.users.length
    ? state.users.map((user) => {
        const pinStatus = user.pin ? '' : ' · PIN sin configurar';
        return `
          <div class="user-row">
            <div>
              <strong>${escapeHtml(user.name)}</strong>
              <div class="muted">${user.id === state.settings.activeUserId ? 'Usuario activo' : 'Disponible para ventas'}${pinStatus}</div>
            </div>
            <span class="badge soft">${escapeHtml(user.role)}</span>
            <button class="small-btn" onclick="omegaPos.editUser('${user.id}')">Editar</button>
            ${state.users.length === 1 ? '<span class="badge soft">Base</span>' : `<button class="small-btn danger" onclick="omegaPos.deleteUser('${user.id}')">Eliminar</button>`}
          </div>
        `;
      }).join('')
    : emptyState('No hay usuarios registrados.');
}

function saveUserFromForm(event) {
  event.preventDefault();
  const id = elements.userId.value.trim();
  const existing = state.users.find((user) => user.id === id);
  const rawPin = elements.userPinField ? elements.userPinField.value.trim() : '';
  const resolvedPin = rawPin || (existing ? String(existing.pin || '').trim() : '');
  const payload = { id: id || uid('user'), name: elements.userNameField.value.trim(), role: elements.userRoleField.value, pin: resolvedPin };
  if (!payload.name) {
    alert('El usuario necesita nombre.');
    return;
  }
  if (!payload.pin) {
    alert('Asigna un PIN de acceso para el usuario.');
    return;
  }
  if (payload.pin.length < 4) {
    alert('El PIN debe tener al menos 4 digitos.');
    return;
  }
  if (existing) {
    existing.name = payload.name;
    existing.role = payload.role;
    existing.pin = payload.pin;
    addLog('Usuario actualizado', existing.name);
  } else {
    state.users.push(payload);
    addLog('Usuario creado', payload.name);
  }
  if (!state.settings.activeUserId) state.settings.activeUserId = payload.id;
  resetUserFormState();
  persist();
  render();
}

function editUser(userId) {
  const user = getUserById(userId);
  if (!user) return;
  elements.userId.value = user.id;
  elements.userNameField.value = user.name;
  elements.userRoleField.value = user.role;
  if (elements.userPinField) {
    elements.userPinField.value = '';
    elements.userPinField.placeholder = user.pin ? 'Deja en blanco para mantener' : 'Minimo 4 digitos';
  }
  switchView('configuracion');
}

function deleteUser(userId) {
  const user = getUserById(userId);
  if (!user) return;
  if (state.users.length === 1) {
    alert('Debe existir al menos un usuario.');
    return;
  }
  if (!confirm(`Eliminar usuario ${user.name}?`)) return;
  state.users = state.users.filter((entry) => entry.id !== userId);
  if (state.settings.activeUserId === userId) state.settings.activeUserId = state.users[0].id;
  addLog('Usuario eliminado', user.name);
  persist();
  render();
}

function resetUserFormState() {
  elements.userForm.reset();
  elements.userId.value = '';
  elements.userRoleField.value = 'admin';
  if (elements.userPinField) {
    elements.userPinField.value = '';
    elements.userPinField.placeholder = 'Minimo 4 digitos';
  }
}

function changeActiveUser() {
  state.settings.activeUserId = elements.activeUserSelect.value;
  persist();
  render();
}

function openShift() {
  if (getOpenShift()) {
    alert('Ya existe un turno abierto.');
    return;
  }
  const raw = prompt('Dinero inicial en caja para abrir turno:', '0');
  if (raw === null) return;
  const openingCash = Math.max(0, safeNumber(raw));
  const user = getActiveUser();
  const shift = { id: uid('shift'), number: formatDocumentNumber('TURNO', nextCounter('shift')), openedAt: new Date().toISOString(), openedById: user.id, openedByName: user.name, openingCash, expectedCash: openingCash, actualCash: 0, difference: 0, status: 'open' };
  state.shifts.push(shift);
  addLog('Turno abierto', `${shift.number} · ${formatCurrency(openingCash)}`);
  persist();
  render();
}

function closeShift() {
  const shift = getOpenShift();
  if (!shift) {
    alert('No hay turno abierto.');
    return;
  }
  const cashSales = getCashSalesForShift(shift.id);
  const expectedCash = shift.openingCash + cashSales;
  const raw = prompt(`Efectivo esperado: ${formatCurrency(expectedCash)}\nIngresa efectivo real contado:`);
  if (raw === null) return;
  const actualCash = Math.max(0, safeNumber(raw));
  shift.expectedCash = expectedCash;
  shift.actualCash = actualCash;
  shift.difference = actualCash - expectedCash;
  shift.closedAt = new Date().toISOString();
  shift.status = 'closed';
  addLog('Turno cerrado', `${shift.number} · Diferencia ${formatCurrency(shift.difference)}`);
  persist();
  render();
}
function printSaleTicket(saleId) {
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale) return;
  const business = sale.businessSnapshot || state.settings;
  const formatTicketCurrency = (value) => formatCurrencyWith(value, business.currencyLocale || state.settings.currencyLocale, business.currencyCode || state.settings.currencyCode);
  const logo = business.logoDataUrl || state.settings.logoDataUrl;
  const logoHtml = logo ? `<div class="ticket-logo"><img src="${logo}" alt="Logo" /></div>` : '';
  const isMixed = sale.paymentMethod === 'mixto';
  const mixedLabel = sale.mixedMethod === 'transferencia' ? 'Transferencia' : 'Tarjeta';
  const qrPayload = [
    `Ticket:${sale.number}`,
    `Fecha:${sale.createdAt}`,
    `Total:${Number(sale.total || 0).toFixed(2)}`,
    `Cliente:${sale.customerName || 'Consumidor final'}`
  ].join('|');
  const qrHtml = buildTicketQrMarkup(qrPayload, `QR ${sale.number}`);
  const fiscalBlock = business.fiscalEnabled ? `
    <hr />
    <p><strong>Fiscal ${escapeHtml(business.fiscalCountry || '')}</strong></p>
    ${business.fiscalId ? `<p>ID fiscal: <strong>${escapeHtml(business.fiscalId)}</strong></p>` : ''}
    ${business.fiscalSeries ? `<p>Serie: <strong>${escapeHtml(business.fiscalSeries)}</strong></p>` : ''}
    ${business.fiscalResolution ? `<p>Resolucion: <strong>${escapeHtml(business.fiscalResolution)}</strong></p>` : ''}
    ${business.fiscalNote ? `<p>${escapeHtml(business.fiscalNote)}</p>` : ''}
  ` : '';
  const paymentDetails = isMixed
    ? `
      <p>Pago: <strong>Mixto</strong></p>
      <p>Efectivo: <strong>${formatTicketCurrency(sale.cashReceived || 0)}</strong></p>
      <p>${mixedLabel}: <strong>${formatTicketCurrency(sale.mixedAmount || 0)}</strong></p>
    `
    : `
      <p>Pago: <strong>${escapeHtml(sale.paymentMethod)}</strong></p>
      <p>Recibido: <strong>${formatTicketCurrency(sale.cashReceived || 0)}</strong></p>
    `;
  const lineItems = sale.items.map((item) => `
    <tr>
      <td>${escapeHtml(item.name)}</td>
      <td>${item.quantity}</td>
      <td>${formatTicketCurrency(item.price)}</td>
      <td>${formatTicketCurrency(item.subtotal)}</td>
    </tr>
  `).join('');

  openPrintWindow(`Ticket ${sale.number}`, `
    ${logoHtml}
    <h1>${escapeHtml(business.businessName || state.settings.businessName)}</h1>
    <p>${escapeHtml(business.address || '')}</p>
    <p>${escapeHtml(business.phone || '')}</p>
    ${business.branchName ? `<p><strong>Sucursal:</strong> ${escapeHtml(business.branchName)}</p>` : ''}
    ${business.tenantName ? `<p><strong>Empresa:</strong> ${escapeHtml(business.tenantName)}</p>` : ''}
    <hr />
    <p><strong>Venta:</strong> ${escapeHtml(sale.number)}</p>
    <p><strong>Fecha:</strong> ${formatDateTime(sale.createdAt)}</p>
    <p><strong>Cliente:</strong> ${escapeHtml(sale.customerName || 'Consumidor final')}</p>
    <p><strong>Vendedor:</strong> ${escapeHtml(sale.sellerName || 'Sin vendedor')}</p>
    <table>
      <thead><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead>
      <tbody>${lineItems}</tbody>
    </table>
    <hr />
    <p>Subtotal: <strong>${formatTicketCurrency(sale.subtotal)}</strong></p>
    <p>Desc. lineas: <strong>${formatTicketCurrency(sale.lineDiscountAmount)}</strong></p>
    <p>Desc. general: <strong>${formatTicketCurrency(sale.discountAmount)}</strong></p>
    <p>IVA: <strong>${formatTicketCurrency(sale.taxAmount)}</strong></p>
    <p>Total: <strong>${formatTicketCurrency(sale.total)}</strong></p>
    ${paymentDetails}
    <p>Cambio: <strong>${formatTicketCurrency(sale.changeAmount || 0)}</strong></p>
    ${sale.note ? `<p>Nota: <strong>${escapeHtml(sale.note)}</strong></p>` : ''}
    ${qrHtml}
    ${fiscalBlock}
    <p>${escapeHtml(business.receiptFooter || state.settings.receiptFooter)}</p>
  `, business.accentColor || state.settings.accentColor);
}

function printLastTicket() {
  const sale = state.sales.find((entry) => entry.id === state.settings.lastTicketSaleId) || [...state.sales].sort(sortByDateDesc('createdAt'))[0];
  if (!sale) {
    alert('Aun no hay tickets para imprimir.');
    return;
  }
  printSaleTicket(sale.id);
}

function printTodayClosure() {
  const today = getTodayKey();
  const sales = getActiveSales().filter((sale) => sale.createdAt.startsWith(today));
  const returns = state.returns.filter((entry) => entry.createdAt.startsWith(today));
  const currentShift = getOpenShift();
  const lastClosedShift = [...state.shifts].filter((shift) => shift.status === 'closed').sort(sortByDateDesc('closedAt'))[0];
  const shift = currentShift || lastClosedShift;

  openPrintWindow('Cierre Diario', `
    <h1>${escapeHtml(state.settings.businessName)} - Cierre Diario</h1>
    <p>${formatDateTime(new Date().toISOString())}</p>
    <hr />
    <p>Ventas del dia: <strong>${sales.length}</strong></p>
    <p>Total vendido: <strong>${formatCurrency(sumBy(sales, 'total'))}</strong></p>
    <p>Ganancia estimada: <strong>${formatCurrency(sumBy(sales, 'profit'))}</strong></p>
    <p>Devoluciones del dia: <strong>${returns.length}</strong></p>
    <p>Cuentas por cobrar: <strong>${formatCurrency(getReceivablesTotal())}</strong></p>
    <p>Cuentas por pagar: <strong>${formatCurrency(getPayablesTotal())}</strong></p>
    <hr />
    ${shift ? `
      <p>Turno de referencia: <strong>${escapeHtml(shift.number)}</strong></p>
      <p>Caja inicial: <strong>${formatCurrency(shift.openingCash)}</strong></p>
      <p>Efectivo esperado: <strong>${formatCurrency(shift.status === 'open' ? shift.openingCash + getCashSalesForShift(shift.id) : shift.expectedCash)}</strong></p>
      <p>Efectivo real: <strong>${formatCurrency(shift.actualCash || 0)}</strong></p>
      <p>Diferencia: <strong>${formatCurrency(shift.difference || 0)}</strong></p>
    ` : '<p>No hay turno registrado todavia.</p>'}
  `, state.settings.accentColor);
}

function saveSettings(event) {
  event.preventDefault();
  const previousBusinessType = state.settings.businessType;
  state.settings.businessName = elements.businessName.value.trim() || defaultState.settings.businessName;
  state.settings.businessType = elements.businessType.value;
  state.settings.slogan = elements.businessSlogan.value.trim() || defaultState.settings.slogan;
  state.settings.phone = elements.businessPhone.value.trim();
  state.settings.address = elements.businessAddress.value.trim();
  if (elements.currencyCode) state.settings.currencyCode = elements.currencyCode.value || defaultState.settings.currencyCode;
  if (elements.currencyLocale) state.settings.currencyLocale = elements.currencyLocale.value || defaultState.settings.currencyLocale;
  if (elements.fiscalEnabled) state.settings.fiscalEnabled = Boolean(elements.fiscalEnabled.checked);
  if (elements.fiscalCountry) state.settings.fiscalCountry = elements.fiscalCountry.value || defaultState.settings.fiscalCountry;
  if (elements.fiscalId) state.settings.fiscalId = elements.fiscalId.value.trim();
  if (elements.fiscalSeries) state.settings.fiscalSeries = elements.fiscalSeries.value.trim();
  if (elements.fiscalResolution) state.settings.fiscalResolution = elements.fiscalResolution.value.trim();
  if (elements.fiscalNote) state.settings.fiscalNote = elements.fiscalNote.value.trim();
  if (elements.lotTrackingEnabled) state.settings.lotTrackingEnabled = Boolean(elements.lotTrackingEnabled.checked);
  state.settings.taxRate = safeNumber(elements.taxRate.value);
  state.settings.accentColor = normalizeColor(elements.accentColor.value);
  state.settings.receiptFooter = elements.receiptFooter.value.trim() || defaultState.settings.receiptFooter;
  addLog('Configuracion actualizada', state.settings.businessName);
  persist();
  render();
  if (previousBusinessType !== state.settings.businessType && !state.products.length) {
    state.products = cloneTemplateProducts(state.settings.businessType);
    persist();
    render();
  }
}

function handleLogoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.settings.logoDataUrl = reader.result;
    addLog('Logo actualizado', file.name);
    persist();
    renderBranding();
  };
  reader.readAsDataURL(file);
}

function removeLogo() {
  state.settings.logoDataUrl = '';
  addLog('Logo eliminado', state.settings.businessName);
  persist();
  renderBranding();
}

function resetCatalogFromTemplate() {
  const normalizedType = normalizeBusinessType(state.settings.businessType);
  const hasTemplate = Boolean(templates[normalizedType]);
  const fallbackType = hasTemplate ? normalizedType : 'mini-market';
  const label = getBusinessTypeLabel(state.settings.businessType);
  const fallbackLabel = getBusinessTypeLabel(fallbackType);
  const message = hasTemplate
    ? `Se reemplazara el catalogo actual por la plantilla de ${label}.`
    : `No hay plantilla para ${label}. Se cargara plantilla base ${fallbackLabel}.`;
  if (!confirm(message)) return;
  state.products = cloneTemplateProducts(fallbackType);
  state.cart = [];
  addLog('Plantilla cargada', hasTemplate ? normalizedType : fallbackType);
  persist();
  render();
}

function exportData() {
  syncActiveTenantData();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  downloadBlob(blob, `${slugify(state.settings.businessName)}-omega-pos-backup.json`);
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...deepClone(defaultState), ...parsed, settings: { ...deepClone(defaultState).settings, ...(parsed.settings || {}) }, counters: { ...deepClone(defaultState).counters, ...(parsed.counters || {}) } };
      ensureBaseRecords();
      ensureEnhancementState();
      addLog('Datos importados', file.name);
      persist();
      render();
      alert('Datos importados correctamente.');
    } catch {
      alert('El archivo JSON no es valido.');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

function toCsvRow(values) {
  return values.map((value) => {
    const raw = value === null || value === undefined ? '' : String(value);
    if (/[",\n]/.test(raw)) return `"${raw.replace(/"/g, '""')}"`;
    return raw;
  }).join(',');
}

function exportAccounting(type) {
  const { isInRange, rawMonth, start, end } = getReportFilter();
  const rangeLabel = rawMonth || (start || end ? `${start || 'inicio'}-${end || 'hoy'}` : getTodayKey());
  if (type === 'sales') {
    const rows = getActiveSales().filter((sale) => isInRange(sale.createdAt)).map((sale) => ([
      formatDateTime(sale.createdAt),
      sale.number,
      sale.customerName || '',
      sale.sellerName || '',
      sale.paymentMethod,
      sale.saleMode,
      sale.subtotal,
      sale.discountAmount,
      sale.taxAmount,
      sale.total
    ]));
    if (!rows.length) {
      alert('No hay ventas para exportar en este periodo.');
      return;
    }
    const header = ['Fecha', 'Numero', 'Cliente', 'Vendedor', 'Metodo', 'Modo', 'Subtotal', 'Descuento', 'Impuesto', 'Total'];
    const csv = [toCsvRow(header), ...rows.map(toCsvRow)].join('\n');
    downloadBlob(new Blob([csv], { type: 'text/csv' }), `ventas-${rangeLabel}.csv`);
    return;
  }

  const rows = state.purchases.filter((purchase) => isInRange(purchase.createdAt)).map((purchase) => ([
    formatDateTime(purchase.createdAt),
    purchase.number,
    purchase.supplierName,
    purchase.productName,
    purchase.quantity,
    purchase.unitCost,
    purchase.total,
    purchase.paymentType,
    purchase.status
  ]));
  if (!rows.length) {
    alert('No hay compras para exportar en este periodo.');
    return;
  }
  const header = ['Fecha', 'Numero', 'Proveedor', 'Producto', 'Cantidad', 'Costo unitario', 'Total', 'Pago', 'Estado'];
  const csv = [toCsvRow(header), ...rows.map(toCsvRow)].join('\n');
  downloadBlob(new Blob([csv], { type: 'text/csv' }), `compras-${rangeLabel}.csv`);
}

function resetApp() {
  if (!state.appSettings?.demoMode) {
    alert('El modo demo esta desactivado. Reactivalo en Configuracion si deseas reiniciar la data local.');
    return;
  }
  if (!confirm('Se reiniciara la demo local completa. ¿Deseas continuar?')) return;
  state = deepClone(defaultState);
  ensureBaseRecords();
  state.products = cloneTemplateProducts(state.settings.businessType);
  persist();
  render();
}
function addLog(action, detail = '') {
  state.logs.unshift({ id: uid('log'), action, detail, userName: getActiveUser()?.name || 'Sistema', createdAt: new Date().toISOString() });
  state.logs = state.logs.slice(0, MAX_LOGS);
}

function addStockMovement({ productId, productName, type, quantity, userName, reference, note }) {
  state.stockMovements.unshift({ id: uid('movement'), productId, productName, type, quantity, userName, reference, note, createdAt: new Date().toISOString() });
  state.stockMovements = state.stockMovements.slice(0, MAX_MOVEMENTS);
}

function getLowStockProducts() {
  return [...state.products].filter((product) => product.stock <= product.minStock).sort((a, b) => a.stock - b.stock);
}

function getActiveSales() {
  return state.sales.filter((sale) => sale.status !== 'returned');
}

function getReceivablesTotal() {
  return state.customers.reduce((sum, customer) => sum + safeNumber(customer.balance), 0);
}

function getPayablesTotal() {
  return state.purchases.reduce((sum, purchase) => sum + safeNumber(purchase.balance), 0);
}

function getCashInFromSale(sale) {
  if (sale.saleMode !== 'contado') return 0;
  if (sale.paymentMethod === 'efectivo') return safeNumber(sale.total);
  if (sale.paymentMethod === 'mixto') {
    const cashReceived = safeNumber(sale.cashReceived);
    const changeAmount = safeNumber(sale.changeAmount);
    return Math.max(0, cashReceived - changeAmount);
  }
  return 0;
}

function getCashSalesForShift(shiftId) {
  return getActiveSales().filter((sale) => sale.shiftId === shiftId).reduce((sum, sale) => sum + getCashInFromSale(sale), 0);
}

function getQuantityReservedInCart(productId) {
  return state.cart.find((item) => item.productId === productId)?.quantity || 0;
}

function getProductById(productId) {
  return state.products.find((product) => product.id === productId);
}

function getCustomerById(customerId) {
  return state.customers.find((customer) => customer.id === customerId);
}

function getSupplierById(supplierId) {
  return state.suppliers.find((supplier) => supplier.id === supplierId);
}

function getUserById(userId) {
  return state.users.find((user) => user.id === userId);
}

function getActiveUser() {
  return getUserById(state.settings.activeUserId) || state.users[0] || defaultUser();
}

function getOpenShift() {
  return state.shifts.find((shift) => shift.status === 'open');
}

function getSupplierPurchaseCount(supplierId) {
  return state.purchases.filter((purchase) => purchase.supplierId === supplierId).length;
}

function safeNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getCurrencyFormatter() {
  const locale = state?.settings?.currencyLocale || defaultState.settings.currencyLocale;
  const code = state?.settings?.currencyCode || defaultState.settings.currencyCode;
  if (!currencyFormatterCache || currencyFormatterLocale !== locale || currencyFormatterCode !== code) {
    try {
      currencyFormatterCache = new Intl.NumberFormat(locale, { style: 'currency', currency: code });
      currencyFormatterLocale = locale;
      currencyFormatterCode = code;
    } catch {
      currencyFormatterCache = new Intl.NumberFormat(defaultState.settings.currencyLocale, { style: 'currency', currency: defaultState.settings.currencyCode });
      currencyFormatterLocale = defaultState.settings.currencyLocale;
      currencyFormatterCode = defaultState.settings.currencyCode;
    }
  }
  return currencyFormatterCache;
}

function formatCurrency(value) {
  return getCurrencyFormatter().format(safeNumber(value));
}

function formatCurrencyWith(value, locale, code) {
  try {
    return new Intl.NumberFormat(locale || defaultState.settings.currencyLocale, { style: 'currency', currency: code || defaultState.settings.currencyCode }).format(safeNumber(value));
  } catch {
    return formatCurrency(value);
  }
}

function formatDateTime(value) {
  if (!value) return 'Sin fecha';
  return new Date(value).toLocaleString('es-NI', { dateStyle: 'short', timeStyle: 'short' });
}

function getTodayKey() {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, '0');
  const day = `${now.getDate()}`.padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function sortByDateDesc(key) {
  return (a, b) => new Date(b[key] || 0).getTime() - new Date(a[key] || 0).getTime();
}

function sumBy(items, key) {
  return items.reduce((sum, item) => sum + safeNumber(item[key]), 0);
}

function nextCounter(type) {
  state.counters[type] = safeNumber(state.counters[type]) + 1;
  return state.counters[type];
}

function formatDocumentNumber(prefix, number) {
  return `${prefix}-${String(number).padStart(5, '0')}`;
}

function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateBarcode() {
  const timeChunk = `${Date.now()}`.slice(-8);
  const randomChunk = `${Math.floor(Math.random() * 99999)}`.padStart(5, '0');
  return `${timeChunk}${randomChunk}`;
}

function normalizeText(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function emptyState(text) {
  return `<div class="empty-state">${escapeHtml(text)}</div>`;
}

function escapeHtml(value) {
  return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getInitial(value) {
  return String(value || 'O').trim().charAt(0).toUpperCase() || 'O';
}

function normalizeColor(value) {
  return /^#[0-9a-f]{6}$/i.test(value || '') ? value : '#1c6b4a';
}

function buildTicketQrMarkup(payload, label = 'Codigo QR del ticket') {
  const text = String(payload || '').trim();
  const safeLabel = escapeHtml(label);
  if (!text) {
    return `<div class="ticket-qr ticket-qr-fallback"><span>${safeLabel}</span></div>`;
  }
  if (typeof qrcode !== 'function') {
    return `<div class="ticket-qr ticket-qr-fallback"><span>${safeLabel}</span><small>${escapeHtml(text)}</small></div>`;
  }
  try {
    const qr = qrcode(0, 'M');
    qr.addData(text, 'Byte');
    qr.make();
    const qrSvg = qr.createSvgTag({
      cellSize: 4,
      margin: 4,
      scalable: true,
      alt: { text: label },
      title: { text: label }
    });
    return `<div class="ticket-qr" aria-label="${safeLabel}">${qrSvg}</div>`;
  } catch (error) {
    console.warn('No se pudo generar el QR local del ticket.', error);
    return `<div class="ticket-qr ticket-qr-fallback"><span>${safeLabel}</span><small>${escapeHtml(text)}</small></div>`;
  }
}

function hexToRgba(hex, alpha) {
  const normalized = normalizeColor(hex).replace('#', '');
  const bigint = parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function slugify(value) {
  return normalizeText(value).replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'omega-pos';
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getAppDialogState() {
  if (!window.__omegaAppDialogState) {
    window.__omegaAppDialogState = {
      onConfirm: null,
      onCancel: null,
      open: false
    };
  }
  return window.__omegaAppDialogState;
}

function closeAppDialog(runCancel = false) {
  const dialogState = getAppDialogState();
  const cancelHandler = runCancel ? dialogState.onCancel : null;
  dialogState.onConfirm = null;
  dialogState.onCancel = null;
  dialogState.open = false;

  if (elements.appDialogOverlay) {
    elements.appDialogOverlay.classList.add('hidden');
    elements.appDialogOverlay.setAttribute('aria-hidden', 'true');
  }
  document.body.classList.remove('dialog-open');
  if (elements.appDialogInputWrap) elements.appDialogInputWrap.classList.add('hidden');
  if (elements.appDialogInput) {
    elements.appDialogInput.value = '';
    elements.appDialogInput.type = 'text';
    elements.appDialogInput.step = 'any';
  }
  if (cancelHandler) cancelHandler();
}

function openAppDialog({
  title = 'Omega POS',
  eyebrow = 'Omega POS',
  html = '',
  confirmLabel = 'Aceptar',
  cancelLabel = 'Cancelar',
  showCancel = false,
  inputLabel = '',
  inputType = 'text',
  inputValue = '',
  inputStep = 'any',
  onConfirm = null,
  onCancel = null
} = {}) {
  const dialogState = getAppDialogState();
  dialogState.onConfirm = onConfirm;
  dialogState.onCancel = onCancel;
  dialogState.open = true;

  if (elements.appDialogEyebrow) elements.appDialogEyebrow.textContent = eyebrow;
  if (elements.appDialogTitle) elements.appDialogTitle.textContent = title;
  if (elements.appDialogBody) elements.appDialogBody.innerHTML = html;
  if (elements.appDialogConfirmBtn) elements.appDialogConfirmBtn.textContent = confirmLabel;
  if (elements.appDialogCancelBtn) {
    elements.appDialogCancelBtn.textContent = cancelLabel;
    elements.appDialogCancelBtn.classList.toggle('hidden', !showCancel);
  }
  if (elements.appDialogInputWrap && elements.appDialogInput) {
    const needsInput = Boolean(inputLabel);
    elements.appDialogInputWrap.classList.toggle('hidden', !needsInput);
    elements.appDialogInputWrap.firstChild.textContent = inputLabel;
    elements.appDialogInput.type = inputType;
    elements.appDialogInput.step = inputStep;
    elements.appDialogInput.value = inputValue;
  }
  if (elements.appDialogOverlay) {
    elements.appDialogOverlay.classList.remove('hidden');
    elements.appDialogOverlay.setAttribute('aria-hidden', 'false');
  }
  document.body.classList.add('dialog-open');
  setTimeout(() => {
    if (inputLabel && elements.appDialogInput) {
      elements.appDialogInput.focus();
      elements.appDialogInput.select?.();
      return;
    }
    elements.appDialogConfirmBtn?.focus();
  }, 20);
}

function handleAppDialogConfirm() {
  const dialogState = getAppDialogState();
  if (!dialogState.open) return;
  const inputValue = elements.appDialogInputWrap && !elements.appDialogInputWrap.classList.contains('hidden')
    ? elements.appDialogInput?.value ?? ''
    : '';
  const result = dialogState.onConfirm ? dialogState.onConfirm(inputValue) : true;
  if (result !== false) closeAppDialog(false);
}

function bindAppDialog() {
  if (window.__omegaAppDialogBound) return;
  if (elements.appDialogConfirmBtn) elements.appDialogConfirmBtn.addEventListener('click', handleAppDialogConfirm);
  if (elements.appDialogCancelBtn) elements.appDialogCancelBtn.addEventListener('click', () => closeAppDialog(true));
  if (elements.appDialogCloseBtn) elements.appDialogCloseBtn.addEventListener('click', () => closeAppDialog(true));
  if (elements.appDialogInput) {
    elements.appDialogInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleAppDialogConfirm();
      }
    });
  }
  if (elements.appDialogOverlay) {
    elements.appDialogOverlay.addEventListener('click', (event) => {
      if (event.target === elements.appDialogOverlay) closeAppDialog(true);
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && getAppDialogState().open) {
      event.preventDefault();
      closeAppDialog(true);
    }
  });
  installDialogAlertBridge();
  window.__omegaAppDialogBound = true;
}

function showInfoDialog(title, html, eyebrow = 'Detalle') {
  openAppDialog({
    title,
    eyebrow,
    html,
    confirmLabel: 'Cerrar'
  });
}

function formatDialogMessage(message) {
  const text = String(message ?? '').trim();
  if (!text) return '<p class="muted">Sin detalles.</p>';
  return `<p>${escapeHtml(text).replace(/\n/g, '<br />')}</p>`;
}

function installDialogAlertBridge() {
  if (window.__omegaAlertBridgeInstalled) return;
  window.__omegaNativeAlert = typeof window.alert === 'function' ? window.alert.bind(window) : null;
  window.alert = (message) => {
    showInfoDialog('Aviso del sistema', formatDialogMessage(message), 'Omega POS');
  };
  window.__omegaAlertBridgeInstalled = true;
}

function openInputDialog(options = {}) {
  openAppDialog({
    eyebrow: options.eyebrow || 'Omega POS',
    title: options.title || 'Ingresar dato',
    html: `<p class="muted">${escapeHtml(options.message || '')}</p>`,
    confirmLabel: options.confirmLabel || 'Guardar',
    cancelLabel: 'Cancelar',
    showCancel: true,
    inputLabel: options.inputLabel || 'Valor',
    inputType: options.inputType || 'text',
    inputStep: options.inputStep || 'any',
    inputValue: options.inputValue || '',
    onConfirm: options.onConfirm,
    onCancel: options.onCancel
  });
}

function requestActionConfirmation({ title = 'Confirmar accion', eyebrow = 'Omega POS', message = '', confirmLabel = 'Confirmar', cancelLabel = 'Cancelar', onConfirm = null, onCancel = null } = {}) {
  openAppDialog({
    title,
    eyebrow,
    html: formatDialogMessage(message),
    confirmLabel,
    cancelLabel,
    showCancel: true,
    onConfirm: () => {
      if (typeof onConfirm === 'function') return onConfirm();
      return true;
    },
    onCancel
  });
}

function requestSensitiveAction(actionLabel, onApproved, onCancelled) {
  const security = getSessionSecurityState();
  const activeUser = getActiveUser();

  if (security.locked) {
    alert('Desbloquea la sesion antes de continuar.');
    renderSessionSecurity();
    elements.unlockPinInput?.focus();
    return false;
  }

  if (!activeUser?.pin) {
    alert('El usuario activo no tiene PIN configurado.');
    return false;
  }

  const now = Date.now();
  if (security.lastSensitiveAuthUserId === activeUser.id && (now - security.lastSensitiveAuthAt) <= 60000) {
    touchSessionActivity();
    if (typeof onApproved === 'function') onApproved();
    return true;
  }

  openInputDialog({
    title: 'Confirmacion de seguridad',
    eyebrow: 'PIN requerido',
    message: `Confirma tu PIN para ${actionLabel}:`,
    inputLabel: 'PIN del usuario activo',
    inputType: 'password',
    inputValue: '',
    confirmLabel: 'Confirmar',
    onConfirm: (enteredPin) => {
      if (String(enteredPin || '').trim() !== String(activeUser.pin).trim()) {
        alert('PIN incorrecto.');
        return false;
      }
      security.lastSensitiveAuthAt = Date.now();
      security.lastSensitiveAuthUserId = activeUser.id;
      touchSessionActivity();
      if (typeof onApproved === 'function') onApproved();
      return true;
    },
    onCancel: onCancelled
  });
  return null;
}

function promptForInput(options = {}) {
  return new Promise((resolve) => {
    openInputDialog({
      ...options,
      onConfirm: (value) => {
        resolve({ confirmed: true, value });
        return true;
      },
      onCancel: () => {
        resolve({ confirmed: false, value: '' });
        if (typeof options.onCancel === 'function') options.onCancel();
      }
    });
  });
}

async function connectCloudSession(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.platform', 'Solo el programador del POS puede conectar esta instancia a cloud.')) return;
  const baseUrl = normalizeCloudBaseUrl(elements.cloudBaseUrl?.value || getCloudConfig().baseUrl);
  const email = String(elements.cloudEmail?.value || '').trim().toLowerCase();
  const password = String(elements.cloudPassword?.value || '');
  if (!baseUrl || !email || !password) {
    alert('Completa URL, correo y contrasena cloud para conectar.');
    return;
  }

  try {
    const payload = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).then(async (response) => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok === false) throw new Error(data.error || 'No se pudo iniciar sesion en cloud.');
      return data;
    });

    state.appSettings.cloud.baseUrl = baseUrl;
    state.appSettings.cloud.email = email;
    state.appSettings.cloud.token = payload.token;
    state.appSettings.cloud.enabled = true;
    state.appSettings.cloud.userName = payload.user?.name || '';
    state.appSettings.cloud.userEmail = payload.user?.email || email;
    state.appSettings.cloud.connectedAt = new Date().toISOString();
    state.appSettings.cloud.lastError = '';
    applyCloudDirectory(payload);
    const preserveLocalIfEmpty = isMeaningfulCloudPayload(getCloudBranchPayloadSnapshot());
    await loadCloudBranchState({
      tenantId: state.activeTenantId,
      branchId: state.activeBranchId,
      preserveLocalIfEmpty,
      preferredUserId: state.settings.activeUserId
    });
    if (elements.cloudPassword) elements.cloudPassword.value = '';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert('Cloud conectado correctamente.');
  } catch (error) {
    state.appSettings.cloud.enabled = false;
    state.appSettings.cloud.token = '';
    state.appSettings.cloud.lastError = error.message || 'No se pudo conectar a cloud.';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert(state.appSettings.cloud.lastError);
  }
}

function disconnectCloudSession() {
  if (!isCloudConnected()) {
    state.appSettings.cloud.lastError = '';
    renderCloudConnectionStatus();
    return;
  }
  requestActionConfirmation({
    title: 'Desconectar cloud',
    eyebrow: 'Conexion SaaS',
    message: 'La instancia seguira funcionando localmente, pero dejara de leer y guardar datos en el backend cloud.',
    confirmLabel: 'Desconectar',
    onConfirm: async () => {
      try {
        await cloudRequest('/api/auth/logout', { method: 'POST', body: JSON.stringify({}) });
      } catch {}
      state.appSettings.cloud.token = '';
      state.appSettings.cloud.enabled = false;
      state.appSettings.cloud.connectedAt = '';
      state.appSettings.cloud.lastError = '';
      state.appSettings.cloud.tenantId = '';
      state.appSettings.cloud.branchId = '';
      if (elements.cloudPassword) elements.cloudPassword.value = '';
      persist({ skipCloud: true });
      renderCloudConnectionStatus();
      renderSyncStatus();
    }
  });
}

async function openCreateCloudTenantWizard(presetTenantName = '') {
  if (!isCloudConnected()) {
    alert('Conecta primero esta instancia al backend cloud.');
    return;
  }
  if (!requireCapability('manage.platform', 'Solo el programador del POS puede crear empresas cloud.')) return;

  const tenantAnswer = await promptForInput({
    title: 'Nueva empresa cloud',
    eyebrow: 'Paso 1 de 5',
    message: 'Ingresa el nombre comercial de la empresa que vas a crear en la nube.',
    inputLabel: 'Nombre de empresa',
    inputValue: presetTenantName || state.settings.businessName || ''
  });
  if (!tenantAnswer.confirmed) return;

  const ownerNameAnswer = await promptForInput({
    title: 'Usuario dueno',
    eyebrow: 'Paso 2 de 5',
    message: 'Ingresa el nombre del dueno de la empresa.',
    inputLabel: 'Nombre del dueno',
    inputValue: 'Dueno'
  });
  if (!ownerNameAnswer.confirmed) return;

  const ownerEmailAnswer = await promptForInput({
    title: 'Correo del dueno',
    eyebrow: 'Paso 3 de 5',
    message: 'Este correo servira para iniciar sesion en cloud.',
    inputLabel: 'Correo del dueno',
    inputType: 'email',
    inputValue: ''
  });
  if (!ownerEmailAnswer.confirmed) return;

  const ownerPasswordAnswer = await promptForInput({
    title: 'Contrasena del dueno',
    eyebrow: 'Paso 4 de 5',
    message: 'Define la contrasena minima para el dueno en cloud.',
    inputLabel: 'Contrasena cloud',
    inputType: 'password',
    inputValue: ''
  });
  if (!ownerPasswordAnswer.confirmed) return;

  const branchAnswer = await promptForInput({
    title: 'Sucursal inicial',
    eyebrow: 'Paso 5 de 5',
    message: 'Nombre de la primera sucursal en cloud.',
    inputLabel: 'Sucursal inicial',
    inputValue: getActiveBranch()?.name || 'Sucursal principal'
  });
  if (!branchAnswer.confirmed) return;

  try {
    const created = await cloudRequest('/api/tenants', {
      method: 'POST',
      body: JSON.stringify({
        name: tenantAnswer.value,
        ownerName: ownerNameAnswer.value,
        ownerEmail: ownerEmailAnswer.value,
        ownerPassword: ownerPasswordAnswer.value,
        firstBranchName: branchAnswer.value || 'Sucursal principal'
      })
    });
    const me = await cloudRequest('/api/auth/me');
    applyCloudDirectory(me);
    await loadCloudBranchState({
      tenantId: created.tenant?.id,
      branchId: created.branch?.id,
      preserveLocalIfEmpty: true,
      preferredUserId: state.settings.activeUserId
    });
    state.appSettings.cloud.tenantId = created.tenant?.id || state.appSettings.cloud.tenantId;
    state.appSettings.cloud.branchId = created.branch?.id || state.appSettings.cloud.branchId;
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert(`Empresa cloud creada: ${created.tenant?.name || 'Empresa nueva'}`);
  } catch (error) {
    state.appSettings.cloud.lastError = error.message || 'No se pudo crear la empresa cloud.';
    persist({ skipCloud: true });
    renderCloudConnectionStatus();
    alert(state.appSettings.cloud.lastError);
  }
}

function openPrintWindow(title, body, accentColor = state.settings.accentColor) {
  const frameId = 'omega-print-frame';
  const existingFrame = document.getElementById(frameId);
  if (existingFrame) existingFrame.remove();

  const frame = document.createElement('iframe');
  frame.id = frameId;
  frame.setAttribute('aria-hidden', 'true');
  frame.style.position = 'fixed';
  frame.style.right = '0';
  frame.style.bottom = '0';
  frame.style.width = '0';
  frame.style.height = '0';
  frame.style.opacity = '0';
  frame.style.pointerEvents = 'none';
  frame.style.border = '0';
  document.body.appendChild(frame);

  const win = frame.contentWindow;
  if (!win || !win.document) {
    alert('No se pudo preparar la impresion del ticket.');
    frame.remove();
    return;
  }

  let printed = false;
  const triggerPrint = () => {
    if (printed) return;
    printed = true;
    win.focus();
    win.print();
    win.onafterprint = () => setTimeout(() => frame.remove(), 200);
    setTimeout(() => {
      if (document.body.contains(frame)) frame.remove();
    }, 2000);
  };

  win.document.open();
  win.document.write(`
    <!doctype html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(title)}</title>
      <style>
        :root { --ticket-accent: ${normalizeColor(accentColor)}; --ticket-ink: #1d211b; --ticket-muted: #5e655f; --ticket-line: rgba(29, 33, 27, 0.12); }
        * { box-sizing: border-box; }
        body { font-family: Georgia, 'Times New Roman', serif; padding: 24px; color: var(--ticket-ink); background: #faf7f1; }
        .ticket-shell { max-width: 760px; margin: 0 auto; background: #fffdf8; border: 1px solid var(--ticket-line); border-radius: 24px; overflow: hidden; }
        .ticket-header { padding: 26px 28px 18px; background: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.01)), linear-gradient(135deg, rgba(28, 107, 74, 0.08), rgba(210, 122, 45, 0.08)); border-bottom: 1px solid var(--ticket-line); }
        .ticket-section { padding: 18px 28px; }
        .ticket-eyebrow { margin: 0 0 10px; letter-spacing: .18em; text-transform: uppercase; color: var(--ticket-accent); font-size: 12px; }
        h1 { margin: 0 0 8px; color: var(--ticket-accent); font-size: 34px; line-height: 1; }
        p { margin: 6px 0; }
        .ticket-meta { color: var(--ticket-muted); }
        .ticket-grid, .ticket-summary-grid { display: grid; gap: 12px; }
        .ticket-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .ticket-card { padding: 14px 16px; border-radius: 16px; background: rgba(248, 244, 236, 0.9); border: 1px solid var(--ticket-line); }
        .ticket-card span { display: block; color: var(--ticket-muted); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 4px; }
        .ticket-card strong { font-size: 18px; }
        .ticket-logo { display: flex; justify-content: center; margin-bottom: 12px; }
        .ticket-logo img { max-width: 160px; max-height: 120px; object-fit: contain; }
        .ticket-qr { display: flex; justify-content: center; align-items: center; margin: 12px 0; }
        .ticket-qr img, .ticket-qr svg { width: 140px; height: 140px; display: block; object-fit: contain; }
        .ticket-qr-fallback { flex-direction: column; gap: 8px; padding: 14px; border: 1px dashed var(--ticket-line); border-radius: 16px; background: rgba(248, 244, 236, 0.82); text-align: center; color: var(--ticket-muted); }
        .ticket-qr-fallback span { color: var(--ticket-ink); font-weight: 700; }
        .ticket-qr-fallback small { font-size: 11px; line-height: 1.45; word-break: break-word; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th, td { text-align: left; padding: 10px 6px; border-bottom: 1px solid #ddd; font-size: 14px; vertical-align: top; }
        th { color: var(--ticket-muted); text-transform: uppercase; letter-spacing: .06em; font-size: 12px; }
        hr { border: none; border-top: 1px dashed #bbb; margin: 16px 0; }
        .ticket-summary-grid .summary-row { display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 6px 0; }
        .ticket-summary-grid .summary-row.total { font-size: 20px; border-top: 1px dashed var(--ticket-line); margin-top: 4px; padding-top: 12px; }
        .ticket-note, .ticket-fiscal, .ticket-footer { padding: 14px 16px; border-radius: 16px; background: rgba(248, 244, 236, 0.82); border: 1px solid var(--ticket-line); }
        .ticket-footer { text-align: center; color: var(--ticket-muted); }
        @media print { body { background: white; padding: 0; } .ticket-shell { border: none; border-radius: 0; } }
      </style>
    </head>
    <body>
      <div class="ticket-shell">${body}</div>
    </body>
    </html>
  `);
  win.document.close();
  frame.onload = () => setTimeout(triggerPrint, 180);
  setTimeout(triggerPrint, 360);
}

window.omegaPos = {
  addToCart,
  incrementCartItem,
  decrementCartItem,
  setCartQuantity,
  setLineDiscount,
  removeCartItem,
  loadHold,
  deleteHold,
  editCustomer,
  deleteCustomer,
  collectReceivable,
  showCustomerHistory,
  editSupplier,
  deleteSupplier,
  payPurchaseBalance,
  showPurchaseDetail,
  editProduct,
  deleteProduct,
  adjustProductStock,
  showSaleDetail,
  returnSale,
  printSaleTicket,
  restoreBackup,
  editUser,
  deleteUser
};
function getViewAccessMap() {
  return {
    dashboard: 'view.dashboard',
    ventas: 'view.sales',
    clientes: 'view.customers',
    compras: 'view.purchases',
    inventario: 'view.inventory',
    reportes: 'view.reports',
    configuracion: 'view.settings'
  };
}

function getRoleAccessMap() {
  return {
    admin: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock',
      'manage.users', 'manage.settings', 'manage.templates', 'manage.reset'
    ],
    gerente: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock'
    ],
    cajero: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.reports',
      'sell', 'apply.discount', 'apply.hold', 'manage.shifts'
    ]
  };
}

function getShortcutDefinitions() {
  return [
    { key: '/', label: 'Buscar producto', capability: 'sell' },
    { key: 'Alt+B', label: 'Ir a barcode', capability: 'sell' },
    { key: 'Alt+Enter', label: 'Cobrar venta', capability: 'sell' },
    { key: 'Alt+H', label: 'Guardar HOLD', capability: 'apply.hold' },
    { key: 'Alt+L', label: 'Vaciar carrito', capability: 'sell' },
    { key: 'Alt+1', label: 'Dashboard', capability: 'view.dashboard' },
    { key: 'Alt+2', label: 'Ventas', capability: 'view.sales' },
    { key: 'Alt+3', label: 'Clientes', capability: 'view.customers' },
    { key: 'Alt+4', label: 'Compras', capability: 'view.purchases' },
    { key: 'Alt+5', label: 'Inventario', capability: 'view.inventory' },
    { key: 'Alt+6', label: 'Reportes', capability: 'view.reports' },
    { key: 'Alt+7', label: 'Configuracion', capability: 'view.settings' },
    { key: 'Alt+Shift+T', label: 'Abrir o cerrar turno', capability: 'manage.shifts' }
  ];
}

function getEnhancementElements() {
  return {
    sidebarActiveUser: document.getElementById('sidebar-active-user'),
    sidebarActiveRole: document.getElementById('sidebar-active-role'),
    sidebarPermissionSummary: document.getElementById('sidebar-permission-summary'),
    shortcutList: document.getElementById('shortcut-list'),
    cashSummary: document.getElementById('cash-summary')
  };
}

function ensureEnhancementState() {
  if (!Array.isArray(state.cashMovements)) state.cashMovements = [];
  state.cashMovements = state.cashMovements.map((entry) => ({
    id: entry.id || uid('cash'),
    type: entry.type || 'movimiento',
    amount: safeNumber(entry.amount),
    direction: entry.direction || 'in',
    reference: entry.reference || '',
    note: entry.note || '',
    shiftId: entry.shiftId || '',
    userName: entry.userName || 'Sistema',
    createdAt: entry.createdAt || new Date().toISOString()
  }));
}

function getRoleCapabilities(role = getActiveUser()?.role || 'cajero') {
  const map = getRoleAccessMap();
  return map[role] || map.cajero;
}

function hasCapability(capability, role = getActiveUser()?.role || 'cajero') {
  return getRoleCapabilities(role).includes(capability);
}

function requireCapability(capability, message) {
  if (hasCapability(capability)) return true;
  alert(message || 'Tu rol no tiene permiso para esta accion.');
  return false;
}

function runRenderPipeline() {
  ensureBaseRecords();
  ensureEnhancementState();
  renderBranding();
  renderTenantControls();
  renderSelects();
  renderDashboard();
  renderCatalog();
  renderCart();
  renderCustomers();
  renderReceivables();
  renderSuppliers();
  renderPayables();
  renderPurchases();
  renderInventory();
  renderReports();
  renderUsers();
  syncSettingsForm();
  applyRoleUi();
  applyDemoModeUi();
  applyLotTrackingUi();
  renderShortcutList();
  renderCashSummary();
  renderBackups();
  renderSyncStatus();
}

function render() {
  try {
    runRenderPipeline();
  } catch (error) {
    console.error('Omega POS render failure', error);

    if (!window.__omegaRenderRecovered) {
      window.__omegaRenderRecovered = true;
      rebuildCoreState();
      try {
        runRenderPipeline();
        persist();
        alert('Se corrigieron inconsistencias locales y el POS se recargo automaticamente.');
        return;
      } catch (recoveryError) {
        console.error('Omega POS recovery failure', recoveryError);
      }
    }

    alert('Se detecto un problema con los datos locales. Si algo sigue en blanco, usa Exportar datos JSON y luego Reiniciar demo.');
  }
}

function switchView(viewName) {
  const requiredCapability = getViewAccessMap()[viewName];
  if (requiredCapability && !hasCapability(requiredCapability)) {
    alert(`El rol ${getActiveUser().role} no tiene acceso a ${viewName}.`);
    return;
  }
  elements.navButtons.forEach((button) => button.classList.toggle('active', button.dataset.view === viewName));
  elements.views.forEach((view) => view.classList.toggle('active', view.id === `view-${viewName}`));
  render();
}

function applyRoleUi() {
  const user = getActiveUser();
  const ui = getEnhancementElements();
  if (ui.sidebarActiveUser) ui.sidebarActiveUser.textContent = user.name;
  if (ui.sidebarActiveRole) ui.sidebarActiveRole.textContent = `Rol ${user.role}`;
  if (elements.heroUserTag) elements.heroUserTag.textContent = `Vendedor: ${user.name} · ${user.role}`;

  renderPermissionSummary();
  toggleNavPermissions();

  setFormState(elements.customerForm, hasCapability('manage.customers'));
  setButtonsByText(elements.customersList, ['Editar', 'Eliminar'], hasCapability('manage.customers'));
  setButtonsByText(elements.receivablesList, ['Abonar'], hasCapability('manage.receivables'));

  setFormState(elements.supplierForm, hasCapability('manage.suppliers'));
  setButtonsByText(elements.suppliersList, ['Editar', 'Eliminar'], hasCapability('manage.suppliers'));

  setFormState(elements.purchaseForm, hasCapability('manage.purchases'));
  setButtonsByText(elements.payablesList, ['Abonar'], hasCapability('manage.purchases'));

  setFormState(elements.productForm, hasCapability('manage.products'));
  setButtonsByText(elements.inventoryTable, ['Editar', 'Stock', 'Eliminar'], hasCapability('manage.products'));

  setFormState(elements.settingsForm, hasCapability('manage.settings'));
  setDisabled(elements.logoInput, !hasCapability('manage.settings'));
  setDisabled(elements.removeLogoBtn, !hasCapability('manage.settings'));
  setFormState(elements.platformForm, hasCapability('manage.settings'));
  setDisabled(elements.tenantSelect, !hasCapability('manage.settings'));
  setDisabled(elements.branchSelect, !hasCapability('manage.settings'));
  setDisabled(elements.addTenantBtn, !hasCapability('manage.settings'));
  setDisabled(elements.addBranchBtn, !hasCapability('manage.settings'));
  setDisabled(elements.createBackupBtn, !hasCapability('manage.settings'));
  setDisabled(elements.syncNowBtn, !hasCapability('manage.settings'));

  setFormState(elements.userForm, hasCapability('manage.users'));
  setDisabled(elements.activeUserSelect, !hasCapability('manage.users'));
  setButtonsByText(elements.usersList, ['Editar', 'Eliminar'], hasCapability('manage.users'));

  setDisabled(elements.seedTemplateBtn, !hasCapability('manage.templates'));
  setDisabled(elements.resetAppBtn, !hasCapability('manage.reset'));
  setDisabled(elements.saveHoldBtn, !hasCapability('apply.hold'));
  setDisabled(elements.checkoutBtn, !hasCapability('sell'));
  setDisabled(elements.discountType, !hasCapability('apply.discount'));
  setDisabled(elements.discountValue, !hasCapability('apply.discount'));
  setDisabled(elements.openShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.closeShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.printClosureBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.cashInBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.cashOutBtn, !hasCapability('manage.shifts'));

  const canUseCredit = hasCapability('apply.credit');
  [...elements.saleMode.options].forEach((option) => {
    if (option.value === 'credito') option.disabled = !canUseCredit;
  });
  if (!canUseCredit && elements.saleMode.value === 'credito') elements.saleMode.value = 'contado';

  setButtonsByText(elements.salesHistory, ['Devolver'], hasCapability('return.sales'));
}

function renderPermissionSummary() {
  const ui = getEnhancementElements();
  if (!ui.sidebarPermissionSummary) return;
  const canSwitchBranches = hasCapability('switch.branches') || hasCapability('manage.tenants');
  const chips = [
    { title: 'Caja', value: hasCapability('sell') ? 'Activa' : 'Bloqueada' },
    { title: 'Inventario', value: hasCapability('manage.products') ? 'Editable' : (hasCapability('view.inventory') ? 'Consulta' : 'Oculto') },
    { title: 'Credito', value: hasCapability('apply.credit') ? 'Permitido' : 'Restringido' },
    { title: 'Sucursal', value: canSwitchBranches ? 'Multiple' : 'Fija' },
    { title: 'Gestion', value: hasCapability('manage.settings') ? 'Completa' : 'Limitada' }
  ];
  ui.sidebarPermissionSummary.innerHTML = chips.map((chip) => `<div class="permission-chip"><strong>${chip.title}</strong><span>${chip.value}</span></div>`).join('');
}

function toggleNavPermissions() {
  const activeViewName = getActiveViewName();
  let forceDashboard = false;
  elements.navButtons.forEach((button) => {
    const capability = getViewAccessMap()[button.dataset.view];
    const enabled = !capability || hasCapability(capability);
    button.disabled = !enabled;
    button.classList.toggle('hidden', !enabled);
    button.style.opacity = enabled ? '1' : '.42';
    button.style.cursor = enabled ? 'pointer' : 'not-allowed';
    if (!enabled && button.dataset.view === activeViewName) forceDashboard = true;
  });
  if (forceDashboard && activeViewName !== 'dashboard') {
    elements.navButtons.forEach((button) => button.classList.toggle('active', button.dataset.view === 'dashboard'));
    elements.views.forEach((view) => view.classList.toggle('active', view.id === 'view-dashboard'));
  }
}

function setFormState(form, enabled) {
  if (!form) return;
  const card = form.closest('.card');
  if (card) card.classList.toggle('locked-section', !enabled);
  form.querySelectorAll('input, select, button, textarea').forEach((node) => {
    if (node.type === 'hidden') return;
    node.disabled = !enabled;
  });
}

function setButtonsByText(container, labels, enabled) {
  if (!container) return;
  container.querySelectorAll('button').forEach((button) => {
    const label = button.textContent.trim();
    if (labels.includes(label)) button.disabled = !enabled;
  });
}

function setDisabled(element, disabled) {
  if (!element) return;
  element.disabled = disabled;
  if (element.closest('.card') && ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName)) {
    element.style.opacity = disabled ? '.55' : '1';
  }
}

function setVisible(element, visible) {
  if (!element) return;
  element.classList.toggle('hidden', !visible);
}

function setCardVisibleFromElement(element, visible) {
  if (!element) return;
  const card = element.closest('.card') || element;
  card.classList.toggle('hidden', !visible);
}

function renderShortcutList() {
  const ui = getEnhancementElements();
  if (!ui.shortcutList) return;
  ui.shortcutList.innerHTML = getShortcutDefinitions()
    .filter((shortcut) => !shortcut.capability || hasCapability(shortcut.capability))
    .map((shortcut) => `
      <div class="shortcut-row">
        <span class="shortcut-key">${escapeHtml(shortcut.key)}</span>
        <span class="shortcut-text">${escapeHtml(shortcut.label)}</span>
      </div>
    `).join('');
}

function bindEnhancedShortcuts() {
  if (window.__omegaShortcutsBound) return;
  document.addEventListener('keydown', handleEnhancedShortcuts);
  window.__omegaShortcutsBound = true;
}

function handleEnhancedShortcuts(event) {
  const target = document.activeElement;
  const editing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);

  if (!editing && event.key === '/' && hasCapability('sell')) {
    event.preventDefault();
    switchView('ventas');
    elements.productSearch.focus();
    elements.productSearch.select();
    return;
  }

  if (!event.altKey) return;

  const key = event.key.toLowerCase();
  if (key === 'b' && hasCapability('sell')) {
    event.preventDefault();
    switchView('ventas');
    elements.barcodeInput.focus();
    elements.barcodeInput.select();
    return;
  }
  if (key === 'enter' && hasCapability('sell')) {
    event.preventDefault();
    checkout();
    return;
  }
  if (key === 'h' && hasCapability('apply.hold')) {
    event.preventDefault();
    saveCurrentHold();
    return;
  }
  if (key === 'l' && hasCapability('sell')) {
    event.preventDefault();
    clearCart();
    return;
  }
  if (event.shiftKey && key === 't' && hasCapability('manage.shifts')) {
    event.preventDefault();
    if (getOpenShift()) closeShift(); else openShift();
    return;
  }
  if (['1', '2', '3', '4', '5', '6', '7'].includes(key)) {
    const viewOrder = { '1': 'dashboard', '2': 'ventas', '3': 'clientes', '4': 'compras', '5': 'inventario', '6': 'reportes', '7': 'configuracion' };
    event.preventDefault();
    switchView(viewOrder[key]);
  }
}

function addCashMovement({ type, amount, direction, reference, note, shiftId, userName }) {
  ensureEnhancementState();
  state.cashMovements.unshift({
    id: uid('cash'),
    type,
    amount: safeNumber(amount),
    direction,
    reference: reference || '',
    note: note || '',
    shiftId: shiftId || '',
    userName: userName || getActiveUser().name,
    createdAt: new Date().toISOString()
  });
  state.cashMovements = state.cashMovements.slice(0, 400);
}

function registerCashAdjustment(direction) {
  if (!requireCapability('manage.shifts', 'Tu rol no puede registrar ajustes de caja.')) return;
  const shift = getOpenShift();
  if (!shift) {
    alert('Abre un turno antes de registrar ingresos o salidas de caja.');
    return;
  }
  const label = direction === 'in' ? 'ingreso' : 'salida';
  const raw = prompt(`Monto de ${label} de caja:`, '0');
  if (raw === null) return;
  const amount = Math.max(0, safeNumber(raw));
  if (!amount) {
    alert('Ingresa un monto valido.');
    return;
  }
  const note = prompt('Motivo (opcional):', '') || (direction === 'in' ? 'Ingreso manual' : 'Salida manual');
  addCashMovement({
    type: 'ajuste_caja',
    amount,
    direction,
    reference: shift.number,
    note,
    shiftId: shift.id,
    userName: getActiveUser().name
  });
  addLog(direction === 'in' ? 'Ingreso de caja' : 'Salida de caja', `${shift.number} · ${formatCurrency(amount)}`);
  persist();
  render();
}

function getCashBreakdown(shiftId) {
  const shift = state.shifts.find((entry) => entry.id === shiftId);
  const paymentsIn = state.receivablePayments.filter((entry) => entry.shiftId === shiftId).reduce((sum, entry) => sum + safeNumber(entry.amount), 0);
  const purchaseOut = state.purchases.filter((entry) => entry.shiftId === shiftId && entry.paymentType === 'contado').reduce((sum, entry) => sum + safeNumber(entry.total), 0);
  const payableOut = state.payablePayments.filter((entry) => entry.shiftId === shiftId).reduce((sum, entry) => sum + safeNumber(entry.amount), 0);
  const salesIn = getActiveSales().filter((sale) => sale.shiftId === shiftId).reduce((sum, sale) => sum + getCashInFromSale(sale), 0);
  const returnsOut = state.returns.filter((entry) => entry.shiftId === shiftId).reduce((sum, entry) => {
    if (entry.cashPortion !== undefined) return sum + safeNumber(entry.cashPortion);
    return entry.paymentMethod === 'efectivo' ? sum + safeNumber(entry.amount) : sum;
  }, 0);
  const manualIn = state.cashMovements
    .filter((entry) => entry.shiftId === shiftId && entry.type === 'ajuste_caja' && entry.direction === 'in')
    .reduce((sum, entry) => sum + safeNumber(entry.amount), 0);
  const manualOut = state.cashMovements
    .filter((entry) => entry.shiftId === shiftId && entry.type === 'ajuste_caja' && entry.direction === 'out')
    .reduce((sum, entry) => sum + safeNumber(entry.amount), 0);
  const opening = safeNumber(shift?.openingCash);
  const inflow = opening + salesIn + paymentsIn + manualIn;
  const outflow = purchaseOut + payableOut + returnsOut + manualOut;
  return {
    opening,
    salesIn,
    paymentsIn,
    purchaseOut,
    payableOut,
    returnsOut,
    manualIn,
    manualOut,
    inflow,
    outflow,
    expected: inflow - outflow
  };
}

function renderCashSummary() {
  const ui = getEnhancementElements();
  if (!ui.cashSummary) return;
  const shift = getOpenShift() || [...state.shifts].sort(sortByDateDesc('openedAt'))[0];
  if (!shift) {
    ui.cashSummary.innerHTML = emptyState('Abre un turno para comenzar a auditar caja.');
    return;
  }
  const breakdown = getCashBreakdown(shift.id);
  ui.cashSummary.innerHTML = `
    <div class="summary-row"><span>Turno</span><strong>${escapeHtml(shift.number)}</strong></div>
    <div class="summary-row"><span>Estado</span><strong>${escapeHtml(shift.status)}</strong></div>
    <div class="summary-row"><span>Caja inicial</span><strong>${formatCurrency(breakdown.opening)}</strong></div>
    <div class="summary-row"><span>Ventas en efectivo</span><strong>${formatCurrency(breakdown.salesIn)}</strong></div>
    <div class="summary-row"><span>Abonos de clientes</span><strong>${formatCurrency(breakdown.paymentsIn)}</strong></div>
    <div class="summary-row"><span>Ingresos manuales</span><strong>${formatCurrency(breakdown.manualIn)}</strong></div>
    <div class="summary-row"><span>Compras contado</span><strong>${formatCurrency(breakdown.purchaseOut)}</strong></div>
    <div class="summary-row"><span>Pagos a proveedores</span><strong>${formatCurrency(breakdown.payableOut)}</strong></div>
    <div class="summary-row"><span>Devoluciones efectivo</span><strong>${formatCurrency(breakdown.returnsOut)}</strong></div>
    <div class="summary-row"><span>Salidas manuales</span><strong>${formatCurrency(breakdown.manualOut)}</strong></div>
    <div class="summary-row"><span>Efectivo esperado</span><strong>${formatCurrency(breakdown.expected)}</strong></div>
  `;
}

function renderShiftStatusPanel() {
  const openShiftRecord = getOpenShift();
  if (openShiftRecord) {
    const breakdown = getCashBreakdown(openShiftRecord.id);
    elements.shiftStatusPanel.innerHTML = `
      <div class="shift-row">
        <div>
          <strong>${escapeHtml(openShiftRecord.number)}</strong>
          <div class="muted">Abierto por ${escapeHtml(openShiftRecord.openedByName)} · ${formatDateTime(openShiftRecord.openedAt)}</div>
        </div>
        <span class="badge">Abierto</span>
      </div>
      <div class="summary-row"><span>Caja inicial</span><strong>${formatCurrency(breakdown.opening)}</strong></div>
      <div class="summary-row"><span>Entradas</span><strong>${formatCurrency(breakdown.inflow)}</strong></div>
      <div class="summary-row"><span>Salidas</span><strong>${formatCurrency(breakdown.outflow)}</strong></div>
      <div class="summary-row"><span>Efectivo esperado</span><strong>${formatCurrency(breakdown.expected)}</strong></div>
    `;
    return;
  }

  const lastShift = [...state.shifts].sort(sortByDateDesc('openedAt'))[0];
  if (!lastShift) {
    elements.shiftStatusPanel.innerHTML = emptyState('Todavia no has abierto ningun turno.');
    return;
  }
  const breakdown = getCashBreakdown(lastShift.id);
  elements.shiftStatusPanel.innerHTML = `
    <div class="shift-row">
      <div>
        <strong>${escapeHtml(lastShift.number)}</strong>
        <div class="muted">${formatDateTime(lastShift.openedAt)}${lastShift.closedAt ? ` · Cerrado ${formatDateTime(lastShift.closedAt)}` : ''}</div>
      </div>
      <span class="badge soft">${escapeHtml(lastShift.status)}</span>
    </div>
    <div class="summary-row"><span>Efectivo esperado</span><strong>${formatCurrency(lastShift.expectedCash || breakdown.expected)}</strong></div>
    <div class="summary-row"><span>Efectivo real</span><strong>${formatCurrency(lastShift.actualCash)}</strong></div>
    <div class="summary-row"><span>Diferencia</span><strong>${formatCurrency(lastShift.difference)}</strong></div>
  `;
}
function saveCurrentHold() {
  if (!requireCapability('apply.hold', 'Tu rol no puede guardar ventas en HOLD.')) return;
  if (!state.cart.length) {
    alert('No hay productos en el carrito para guardar en HOLD.');
    return;
  }
  const totals = getCartTotals();
  const holdNumber = formatDocumentNumber('HOLD', nextCounter('hold'));
  const hold = {
    id: uid('hold'),
    number: holdNumber,
    createdAt: new Date().toISOString(),
    customerId: elements.customerSelect.value,
    sellerId: elements.sellerSelect.value,
    saleMode: elements.saleMode.value,
    paymentMethod: elements.paymentMethod.value,
    mixedMethod: elements.mixedMethod ? elements.mixedMethod.value : '',
    mixedAmount: safeNumber(elements.mixedAmount ? elements.mixedAmount.value : 0),
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    cashReceived: safeNumber(elements.cashReceived.value),
    note: elements.customerName.value.trim(),
    total: totals.total,
    preview: state.cart.map((item) => `${item.name} x${item.quantity}`).slice(0, 3).join(', '),
    items: deepClone(state.cart)
  };
  state.holds.push(hold);
  addLog('Venta enviada a HOLD', hold.number);
  clearCart(true);
  persist();
  render();
}

function checkout() {
  if (!requireCapability('sell', 'Tu rol no puede cobrar ventas.')) return;
  if (!state.cart.length) {
    alert('Agrega productos antes de cobrar.');
    return;
  }

  const totals = getCartTotals();
  const customer = getCustomerById(elements.customerSelect.value) || defaultCustomer();
  const seller = getUserById(elements.sellerSelect.value) || getActiveUser();
  const saleMode = elements.saleMode.value;
  const rawPaymentMethod = elements.paymentMethod.value;
  const paymentMethod = saleMode === 'credito' ? 'credito' : rawPaymentMethod;
  const mixedMethod = elements.mixedMethod ? elements.mixedMethod.value : 'tarjeta';
  const mixedAmount = safeNumber(elements.mixedAmount ? elements.mixedAmount.value : 0);
  const note = elements.customerName.value.trim();
  const openShiftRecord = getOpenShift();
  const activeTenant = getActiveTenant();
  const activeBranch = getActiveBranch();

  if (saleMode === 'credito' && !requireCapability('apply.credit', 'Tu rol no puede registrar ventas al credito.')) return;

  if (saleMode === 'credito') {
    if (customer.id === 'walkin') {
      alert('Para vender al credito debes seleccionar un cliente registrado.');
      return;
    }
    const availableCredit = Math.max(0, safeNumber(customer.creditLimit) - safeNumber(customer.balance));
    if (totals.total > availableCredit) {
      alert(`Credito insuficiente. Disponible para ${customer.name}: ${formatCurrency(availableCredit)}`);
      return;
    }
  }

  if (saleMode === 'contado' && (paymentMethod === 'efectivo' || paymentMethod === 'mixto') && !openShiftRecord) {
    alert('Abre un turno antes de registrar ventas en efectivo.');
    return;
  }

  let cashReceived = 0;
  let changeAmount = 0;
  let finalMixedAmount = 0;
  let finalMixedMethod = '';
  if (saleMode === 'contado' && paymentMethod === 'efectivo') {
    cashReceived = safeNumber(elements.cashReceived.value);
    if (cashReceived < totals.total) {
      alert('El efectivo recibido no cubre el total de la venta.');
      return;
    }
    changeAmount = cashReceived - totals.total;
  }
  if (saleMode === 'contado' && paymentMethod === 'mixto') {
    finalMixedAmount = mixedAmount;
    finalMixedMethod = mixedMethod;
    if (finalMixedAmount <= 0) {
      alert('Ingresa el monto en tarjeta o transferencia para el pago mixto.');
      return;
    }
    if (finalMixedAmount > totals.total) {
      alert('El monto mixto no puede ser mayor al total.');
      return;
    }
    const requiredCash = Math.max(0, totals.total - finalMixedAmount);
    cashReceived = safeNumber(elements.cashReceived.value);
    if (cashReceived < requiredCash) {
      alert('El efectivo recibido no cubre el total restante.');
      return;
    }
    changeAmount = cashReceived - requiredCash;
  }

  for (const item of state.cart) {
    const product = getProductById(item.productId);
    if (!product) {
      alert(`El producto ${item.name} ya no existe en inventario.`);
      return;
    }
    if (item.quantity > product.stock) {
      alert(`Stock insuficiente para ${product.name}.`);
      return;
    }
  }

  const saleNumber = formatDocumentNumber('VENTA', nextCounter('sale'));
  const businessSnapshot = {
    businessName: state.settings.businessName,
    address: state.settings.address,
    phone: state.settings.phone,
    receiptFooter: state.settings.receiptFooter,
    taxRate: safeNumber(state.settings.taxRate),
    accentColor: normalizeColor(state.settings.accentColor),
    logoDataUrl: state.settings.logoDataUrl || '',
    currencyCode: state.settings.currencyCode,
    currencyLocale: state.settings.currencyLocale,
    businessType: state.settings.businessType,
    tenantName: activeTenant?.name || '',
    branchName: activeBranch?.name || '',
    fiscalEnabled: Boolean(state.settings.fiscalEnabled),
    fiscalCountry: state.settings.fiscalCountry || '',
    fiscalId: state.settings.fiscalId || '',
    fiscalSeries: state.settings.fiscalSeries || '',
    fiscalResolution: state.settings.fiscalResolution || '',
    fiscalNote: state.settings.fiscalNote || '',
    platformName: state.appSettings?.platformName || ''
  };

  const items = state.cart.map((item) => {
    const lineGross = item.price * item.quantity;
    const lineDiscount = clamp(item.lineDiscount, 0, lineGross);
    const lineTotal = lineGross - lineDiscount;
    const product = getProductById(item.productId);
    return { productId: item.productId, name: item.name, category: item.category || product?.category || 'General', barcode: item.barcode, quantity: item.quantity, price: item.price, cost: item.cost, lineDiscount, subtotal: lineTotal, unit: item.unit || 'unidad' };
  });

  items.forEach((line) => {
    const product = getProductById(line.productId);
    product.stock = Math.max(0, product.stock - line.quantity);
    addStockMovement({ productId: product.id, productName: product.name, type: 'venta', quantity: -line.quantity, userName: seller.name, reference: saleNumber, note: `Venta ${saleNumber}` });
  });

  const pointsEarned = Math.floor(totals.total / 100);
  if (customer.id !== 'walkin') {
    customer.points = safeNumber(customer.points) + pointsEarned;
    if (saleMode === 'credito') customer.balance = safeNumber(customer.balance) + totals.total;
  }

  const sale = {
    id: uid('sale'),
    number: saleNumber,
    createdAt: new Date().toISOString(),
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    customerId: customer.id,
    customerName: customer.id === 'walkin' && note ? note : customer.name,
    sellerId: seller.id,
    sellerName: seller.name,
    saleMode,
    paymentMethod,
    cashReceived,
    changeAmount,
    mixedMethod: finalMixedMethod,
    mixedAmount: finalMixedAmount,
    note,
    items,
    subtotal: totals.subtotal,
    lineDiscountAmount: totals.lineDiscountTotal,
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    discountAmount: totals.discountAmount,
    taxRate: safeNumber(state.settings.taxRate),
    taxAmount: totals.taxAmount,
    total: totals.total,
    totalCost: totals.totalCost,
    profit: totals.profit,
    pointsEarned,
    shiftId: openShiftRecord ? openShiftRecord.id : '',
    shiftNumber: openShiftRecord ? openShiftRecord.number : '',
    status: 'completed',
    businessSnapshot
  };

  state.sales.push(sale);
  state.settings.lastTicketSaleId = sale.id;
  queueSyncEvent('venta', { id: sale.id, number: sale.number, total: sale.total });
  const cashIn = getCashInFromSale(sale);
  if (cashIn > 0 && openShiftRecord) {
    const note = paymentMethod === 'mixto' ? `Cobro mixto ${sale.number}` : `Cobro en efectivo ${sale.number}`;
    addCashMovement({ type: 'venta_efectivo', amount: cashIn, direction: 'in', reference: sale.number, note, shiftId: openShiftRecord.id, userName: seller.name });
  }
  addLog('Venta registrada', `${sale.number} · ${formatCurrency(sale.total)}`);
  clearCart(true);
  persist();
  render();
  printSaleTicket(sale.id);
}

function collectReceivable(customerId) {
  if (!requireCapability('manage.receivables', 'Tu rol no puede registrar abonos a credito.')) return;
  const customer = getCustomerById(customerId);
  if (!customer || customer.balance <= 0) return;
  const raw = prompt(`Saldo pendiente de ${customer.name}: ${formatCurrency(customer.balance)}\nMonto a abonar:`);
  if (raw === null) return;
  const amount = clamp(safeNumber(raw), 0, customer.balance);
  if (!amount) {
    alert('Ingresa un monto valido.');
    return;
  }
  customer.balance = Math.max(0, customer.balance - amount);
  const activeShift = getOpenShift();
  state.receivablePayments.push({ id: uid('rx'), customerId, customerName: customer.name, amount, createdAt: new Date().toISOString(), userName: getActiveUser().name, shiftId: activeShift?.id || '' });
  if (activeShift) addCashMovement({ type: 'cobro_credito', amount, direction: 'in', reference: customer.name, note: 'Abono de cliente', shiftId: activeShift.id });
  addLog('Abono a cuenta por cobrar', `${customer.name} · ${formatCurrency(amount)}`);
  persist();
  render();
}

function savePurchaseFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.purchases', 'Tu rol no puede registrar compras.')) return;
  const supplier = getSupplierById(elements.purchaseSupplierSelect.value);
  const product = getProductById(elements.purchaseProductSelect.value);
  const quantity = Math.max(1, Math.round(safeNumber(elements.purchaseQuantity.value)));
  const unitCost = safeNumber(elements.purchaseCost.value);
  const paymentType = elements.purchasePaymentType.value;
  const note = elements.purchaseNote.value.trim();
  const user = getActiveUser();
  const activeShift = getOpenShift();

  if (!supplier || !product) {
    alert('Selecciona proveedor y producto.');
    return;
  }
  if (!quantity || !unitCost) {
    alert('La compra necesita cantidad y costo validos.');
    return;
  }
  if (paymentType === 'contado' && !activeShift) {
    alert('Abre un turno antes de registrar compras de contado.');
    return;
  }

  const purchaseNumber = formatDocumentNumber('COMPRA', nextCounter('purchase'));
  const total = quantity * unitCost;
  product.stock += quantity;
  product.cost = unitCost;

  const purchase = {
    id: uid('purchase'),
    number: purchaseNumber,
    createdAt: new Date().toISOString(),
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    supplierId: supplier.id,
    supplierName: supplier.name,
    productId: product.id,
    productName: product.name,
    quantity,
    unitCost,
    total,
    paymentType,
    balance: paymentType === 'credito' ? total : 0,
    status: paymentType === 'credito' ? 'pendiente' : 'pagado',
    note,
    userName: user.name,
    shiftId: activeShift?.id || ''
  };

  state.purchases.push(purchase);
  queueSyncEvent('compra', { id: purchase.id, number: purchase.number, total: purchase.total });
  if (paymentType === 'contado' && activeShift) {
    addCashMovement({ type: 'compra_contado', amount: total, direction: 'out', reference: purchase.number, note: `Compra en efectivo a ${supplier.name}`, shiftId: activeShift.id });
  }
  addStockMovement({ productId: product.id, productName: product.name, type: 'compra', quantity, userName: user.name, reference: purchaseNumber, note: note || `Compra a ${supplier.name}` });
  addLog('Compra registrada', `${purchaseNumber} · ${formatCurrency(total)}`);

  elements.purchaseQuantity.value = '';
  elements.purchaseCost.value = '';
  elements.purchaseNote.value = '';
  persist();
  render();
}

function payPurchaseBalance(purchaseId) {
  if (!requireCapability('manage.purchases', 'Tu rol no puede registrar pagos a proveedores.')) return;
  const purchase = state.purchases.find((entry) => entry.id === purchaseId);
  if (!purchase || purchase.balance <= 0) return;
  const activeShift = getOpenShift();
  if (!activeShift) {
    alert('Abre un turno antes de registrar pagos en caja.');
    return;
  }
  const raw = prompt(`Saldo pendiente de ${purchase.number}: ${formatCurrency(purchase.balance)}\nMonto a abonar:`);
  if (raw === null) return;
  const amount = clamp(safeNumber(raw), 0, purchase.balance);
  if (!amount) {
    alert('Ingresa un monto valido.');
    return;
  }
  purchase.balance = Math.max(0, purchase.balance - amount);
  purchase.status = purchase.balance > 0 ? 'pendiente' : 'pagado';
  state.payablePayments.push({ id: uid('px'), purchaseId, supplierName: purchase.supplierName, amount, createdAt: new Date().toISOString(), userName: getActiveUser().name, shiftId: activeShift.id });
  addCashMovement({ type: 'abono_proveedor', amount, direction: 'out', reference: purchase.number, note: `Abono a ${purchase.supplierName}`, shiftId: activeShift.id });
  addLog('Abono a cuenta por pagar', `${purchase.number} · ${formatCurrency(amount)}`);
  persist();
  render();
}
function saveCustomerFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.customers', 'Tu rol no puede gestionar clientes.')) return;
  const id = elements.customerId.value.trim();
  const payload = { id: id || uid('customer'), name: elements.customerNameField.value.trim(), phone: elements.customerPhoneField.value.trim(), email: elements.customerEmailField.value.trim(), address: elements.customerAddressField.value.trim(), notes: elements.customerNotesField ? elements.customerNotesField.value.trim() : '', creditLimit: safeNumber(elements.customerCreditLimitField.value), points: 0, balance: 0, isDefault: false };
  if (!payload.name) {
    alert('El cliente necesita al menos un nombre.');
    return;
  }
  const existing = state.customers.find((customer) => customer.id === payload.id);
  if (existing) {
    existing.name = payload.name;
    existing.phone = payload.phone;
    existing.email = payload.email;
    existing.address = payload.address;
    existing.notes = payload.notes;
    existing.creditLimit = payload.creditLimit;
    addLog('Cliente actualizado', existing.name);
  } else {
    state.customers.push(payload);
    addLog('Cliente creado', payload.name);
  }
  resetCustomerFormState();
  persist();
  render();
}

function deleteCustomer(customerId) {
  if (!requireCapability('manage.customers', 'Tu rol no puede eliminar clientes.')) return;
  const customer = getCustomerById(customerId);
  if (!customer || customer.isDefault) return;
  if (safeNumber(customer.balance) > 0) {
    alert('No puedes eliminar un cliente con saldo pendiente.');
    return;
  }
  if (!confirm(`Eliminar cliente ${customer.name}?`)) return;
  state.customers = state.customers.filter((entry) => entry.id !== customerId);
  addLog('Cliente eliminado', customer.name);
  persist();
  render();
}

function saveSupplierFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.suppliers', 'Tu rol no puede gestionar proveedores.')) return;
  const id = elements.supplierId.value.trim();
  const payload = { id: id || uid('supplier'), name: elements.supplierNameField.value.trim(), contact: elements.supplierContactField.value.trim(), phone: elements.supplierPhoneField.value.trim(), address: elements.supplierAddressField.value.trim() };
  if (!payload.name) {
    alert('El proveedor necesita nombre.');
    return;
  }
  const existing = state.suppliers.find((supplier) => supplier.id === payload.id);
  if (existing) {
    Object.assign(existing, payload);
    addLog('Proveedor actualizado', existing.name);
  } else {
    state.suppliers.push(payload);
    addLog('Proveedor creado', payload.name);
  }
  resetSupplierFormState();
  persist();
  render();
}

function deleteSupplier(supplierId) {
  if (!requireCapability('manage.suppliers', 'Tu rol no puede eliminar proveedores.')) return;
  const supplier = getSupplierById(supplierId);
  if (!supplier) return;
  const hasPending = state.purchases.some((purchase) => purchase.supplierId === supplierId && safeNumber(purchase.balance) > 0);
  if (hasPending) {
    alert('No puedes eliminar un proveedor con cuentas por pagar pendientes.');
    return;
  }
  if (!confirm(`Eliminar proveedor ${supplier.name}?`)) return;
  state.suppliers = state.suppliers.filter((entry) => entry.id !== supplierId);
  addLog('Proveedor eliminado', supplier.name);
  persist();
  render();
}

function saveProductFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.products', 'Tu rol no puede gestionar productos.')) return;
  const id = elements.productId.value.trim();
  const barcode = elements.productBarcode.value.trim() || generateBarcode();
  const sku = elements.productSku ? elements.productSku.value.trim() : '';
  const unit = elements.productUnit ? elements.productUnit.value.trim() : '';
  const lotCode = elements.productLot ? elements.productLot.value.trim() : '';
  const expiryDate = elements.productExpiry ? elements.productExpiry.value : '';
  const payload = { id: id || uid('product'), name: elements.productName.value.trim(), category: elements.productCategory.value.trim(), barcode, sku, unit: unit || 'unidad', lotCode, expiryDate, price: safeNumber(elements.productPrice.value), cost: safeNumber(elements.productCost.value), stock: Math.max(0, Math.round(safeNumber(elements.productStock.value))), minStock: Math.max(0, Math.round(safeNumber(elements.productMinStock.value))) };
  if (!payload.name || !payload.category) {
    alert('Completa nombre y categoria del producto.');
    return;
  }
  if (state.products.some((product) => product.barcode === barcode && product.id !== payload.id)) {
    alert('Ese codigo de barras ya esta siendo usado por otro producto.');
    return;
  }
  if (sku && state.products.some((product) => product.sku === sku && product.id !== payload.id)) {
    alert('Ese SKU ya esta siendo usado por otro producto.');
    return;
  }
  const existing = state.products.find((product) => product.id === payload.id);
  if (existing) {
    const previousStock = existing.stock;
    Object.assign(existing, payload);
    const delta = payload.stock - previousStock;
    if (delta !== 0) addStockMovement({ productId: existing.id, productName: existing.name, type: 'ajuste', quantity: delta, userName: getActiveUser().name, reference: 'AJUSTE', note: 'Cambio manual desde formulario' });
    addLog('Producto actualizado', existing.name);
  } else {
    state.products.push(payload);
    if (payload.stock > 0) addStockMovement({ productId: payload.id, productName: payload.name, type: 'inicio', quantity: payload.stock, userName: getActiveUser().name, reference: 'ALTA', note: 'Inventario inicial' });
    addLog('Producto creado', payload.name);
  }
  resetProductFormState();
  persist();
  render();
}

function deleteProduct(productId) {
  if (!requireCapability('manage.products', 'Tu rol no puede eliminar productos.')) return;
  const product = getProductById(productId);
  if (!product) return;
  if (!confirm(`Eliminar producto ${product.name}?`)) return;
  state.products = state.products.filter((entry) => entry.id !== productId);
  state.cart = state.cart.filter((entry) => entry.productId !== productId);
  addLog('Producto eliminado', product.name);
  persist();
  render();
}

function adjustProductStock(productId) {
  if (!requireCapability('adjust.stock', 'Tu rol no puede ajustar stock manualmente.')) return;
  const product = getProductById(productId);
  if (!product) return;
  const raw = prompt(`Stock actual de ${product.name}: ${product.stock}\nIngresa ajuste en unidades (usa negativo para restar):`, '0');
  if (raw === null) return;
  const delta = Math.round(safeNumber(raw));
  if (!delta) return;
  if (product.stock + delta < 0) {
    alert('El ajuste dejaria el stock en negativo.');
    return;
  }
  product.stock += delta;
  addStockMovement({ productId: product.id, productName: product.name, type: 'ajuste', quantity: delta, userName: getActiveUser().name, reference: 'AJUSTE', note: 'Ajuste manual rapido' });
  addLog('Stock ajustado', `${product.name} · ${delta > 0 ? '+' : ''}${delta}`);
  persist();
  render();
}

function saveUserFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.users', 'Solo administracion puede gestionar usuarios.')) return;
  const id = elements.userId.value.trim();
  const existing = state.users.find((user) => user.id === id);
  const rawPin = elements.userPinField ? elements.userPinField.value.trim() : '';
  const resolvedPin = rawPin || (existing ? String(existing.pin || '').trim() : '');
  const payload = { id: id || uid('user'), name: elements.userNameField.value.trim(), role: elements.userRoleField.value, pin: resolvedPin };
  if (!payload.name) {
    alert('El usuario necesita nombre.');
    return;
  }
  if (!payload.pin) {
    alert('Asigna un PIN de acceso para el usuario.');
    return;
  }
  if (payload.pin.length < 4) {
    alert('El PIN debe tener al menos 4 digitos.');
    return;
  }
  if (existing) {
    existing.name = payload.name;
    existing.role = payload.role;
    existing.pin = payload.pin;
    addLog('Usuario actualizado', existing.name);
  } else {
    state.users.push(payload);
    addLog('Usuario creado', payload.name);
  }
  if (!state.settings.activeUserId) state.settings.activeUserId = payload.id;
  resetUserFormState();
  persist();
  render();
}

function deleteUser(userId) {
  if (!requireCapability('manage.users', 'Solo administracion puede eliminar usuarios.')) return;
  const user = getUserById(userId);
  if (!user) return;
  if (state.users.length === 1) {
    alert('Debe existir al menos un usuario.');
    return;
  }
  if (!confirm(`Eliminar usuario ${user.name}?`)) return;
  state.users = state.users.filter((entry) => entry.id !== userId);
  if (state.settings.activeUserId === userId) state.settings.activeUserId = state.users[0].id;
  addLog('Usuario eliminado', user.name);
  persist();
  render();
}

function changeActiveUser() {
  if (!requireCapability('manage.users', 'Solo administracion puede cambiar el usuario activo manualmente.')) {
    render();
    return;
  }
  state.settings.activeUserId = elements.activeUserSelect.value;
  persist();
  render();
}

function saveSettings(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.settings', 'Solo el dueno o programador pueden cambiar la configuracion.')) return;
  const previousBusinessType = state.settings.businessType;
  state.settings.businessName = elements.businessName.value.trim() || defaultState.settings.businessName;
  state.settings.businessType = elements.businessType.value;
  state.settings.slogan = elements.businessSlogan.value.trim() || defaultState.settings.slogan;
  state.settings.phone = elements.businessPhone.value.trim();
  state.settings.address = elements.businessAddress.value.trim();
  if (elements.currencyCode) state.settings.currencyCode = elements.currencyCode.value || defaultState.settings.currencyCode;
  if (elements.currencyLocale) state.settings.currencyLocale = elements.currencyLocale.value || defaultState.settings.currencyLocale;
  if (elements.fiscalEnabled) state.settings.fiscalEnabled = Boolean(elements.fiscalEnabled.checked);
  if (elements.fiscalCountry) state.settings.fiscalCountry = elements.fiscalCountry.value || defaultState.settings.fiscalCountry;
  if (elements.fiscalId) state.settings.fiscalId = elements.fiscalId.value.trim();
  if (elements.fiscalSeries) state.settings.fiscalSeries = elements.fiscalSeries.value.trim();
  if (elements.fiscalResolution) state.settings.fiscalResolution = elements.fiscalResolution.value.trim();
  if (elements.fiscalNote) state.settings.fiscalNote = elements.fiscalNote.value.trim();
  if (elements.lotTrackingEnabled) state.settings.lotTrackingEnabled = Boolean(elements.lotTrackingEnabled.checked);
  state.settings.taxRate = safeNumber(elements.taxRate.value);
  state.settings.accentColor = normalizeColor(elements.accentColor.value);
  state.settings.receiptFooter = elements.receiptFooter.value.trim() || defaultState.settings.receiptFooter;
  addLog('Configuracion actualizada', state.settings.businessName);
  persist();
  render();
  if (previousBusinessType !== state.settings.businessType && !state.products.length) {
    state.products = cloneTemplateProducts(state.settings.businessType);
    persist();
    render();
  }
}

function savePlatformSettings(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.settings', 'Solo administracion puede cambiar la configuracion de plataforma.')) return;
  const platformBrandValue = elements.platformBrandInput?.value.trim();
  const platformNameValue = elements.platformNameInput?.value.trim();
  state.appSettings.platformBrand = platformBrandValue || defaultState.appSettings.platformBrand;
  state.appSettings.platformName = platformNameValue || defaultState.appSettings.platformName;
  if (elements.platformTaglineInput) state.appSettings.platformTagline = elements.platformTaglineInput.value.trim();
  state.appSettings.showPlatformBrand = elements.showPlatformBrand ? Boolean(elements.showPlatformBrand.checked) : true;
  state.appSettings.demoMode = elements.demoMode ? Boolean(elements.demoMode.checked) : state.appSettings.demoMode;
  state.appSettings.backupEnabled = elements.backupEnabled ? Boolean(elements.backupEnabled.checked) : state.appSettings.backupEnabled;
  state.appSettings.backupIntervalHours = Math.max(1, Math.round(safeNumber(elements.backupInterval?.value || defaultState.appSettings.backupIntervalHours)));
  state.appSettings.offlineMode = elements.offlineMode ? Boolean(elements.offlineMode.checked) : state.appSettings.offlineMode;
  addLog('Plataforma actualizada', state.appSettings.platformName);
  persist();
  render();
}

function handleLogoUpload(event) {
  if (!requireCapability('manage.settings', 'Solo administracion puede cambiar el logo.')) {
    event.target.value = '';
    return;
  }
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.settings.logoDataUrl = reader.result;
    addLog('Logo actualizado', file.name);
    persist();
    renderBranding();
  };
  reader.readAsDataURL(file);
}

function removeLogo() {
  if (!requireCapability('manage.settings', 'Solo administracion puede quitar el logo.')) return;
  state.settings.logoDataUrl = '';
  addLog('Logo eliminado', state.settings.businessName);
  persist();
  renderBranding();
}

function resetCatalogFromTemplate() {
  if (!requireCapability('manage.templates', 'Solo administracion puede cargar plantillas del rubro.')) return;
  const normalizedType = normalizeBusinessType(state.settings.businessType);
  const hasTemplate = Boolean(templates[normalizedType]);
  const fallbackType = hasTemplate ? normalizedType : 'mini-market';
  const label = getBusinessTypeLabel(state.settings.businessType);
  const fallbackLabel = getBusinessTypeLabel(fallbackType);
  const message = hasTemplate
    ? `Se reemplazara el catalogo actual por la plantilla de ${label}.`
    : `No hay plantilla para ${label}. Se cargara plantilla base ${fallbackLabel}.`;
  if (!confirm(message)) return;
  state.products = cloneTemplateProducts(fallbackType);
  state.cart = [];
  addLog('Plantilla cargada', hasTemplate ? normalizedType : fallbackType);
  persist();
  render();
}

function resetApp() {
  if (!requireCapability('manage.reset', 'Solo administracion puede reiniciar la demo.')) return;
  if (!state.appSettings?.demoMode) {
    alert('El modo demo esta desactivado. Reactivalo en Configuracion si deseas reiniciar la data local.');
    return;
  }
  if (!confirm('Se reiniciara la demo local completa. ¿Deseas continuar?')) return;
  state = deepClone(defaultState);
  ensureBaseRecords();
  ensureEnhancementState();
  state.products = cloneTemplateProducts(state.settings.businessType);
  persist();
  render();
}

function openShift() {
  if (!requireCapability('manage.shifts', 'Tu rol no puede abrir turnos.')) return;
  if (getOpenShift()) {
    alert('Ya existe un turno abierto.');
    return;
  }
  openInputDialog({
    title: 'Abrir turno',
    eyebrow: 'Caja y turnos',
    message: 'Ingresa el dinero inicial disponible en caja para este turno.',
    inputLabel: 'Dinero inicial',
    inputType: 'number',
    inputStep: '0.01',
    inputValue: '0',
    confirmLabel: 'Abrir turno',
    onConfirm: (raw) => {
      const openingCash = Math.max(0, safeNumber(raw));
      const user = getActiveUser();
      const shift = { id: uid('shift'), number: formatDocumentNumber('TURNO', nextCounter('shift')), openedAt: new Date().toISOString(), openedById: user.id, openedByName: user.name, openingCash, expectedCash: openingCash, actualCash: 0, difference: 0, status: 'open' };
      state.shifts.push(shift);
      addCashMovement({ type: 'apertura', amount: openingCash, direction: 'in', reference: shift.number, note: 'Apertura de caja', shiftId: shift.id, userName: user.name });
      addLog('Turno abierto', `${shift.number} · ${formatCurrency(openingCash)}`);
      persist();
      render();
      return true;
    }
  });
}

function closeShift() {
  if (!requireCapability('manage.shifts', 'Tu rol no puede cerrar turnos.')) return;
  const shift = getOpenShift();
  if (!shift) {
    alert('No hay turno abierto.');
    return;
  }
  const breakdown = getCashBreakdown(shift.id);
  openInputDialog({
    title: 'Cerrar turno',
    eyebrow: 'Caja y turnos',
    message: `Efectivo esperado: ${formatCurrency(breakdown.expected)}. Ingresa el efectivo real contado.`,
    inputLabel: 'Efectivo real contado',
    inputType: 'number',
    inputStep: '0.01',
    inputValue: String(Math.max(0, safeNumber(breakdown.expected))),
    confirmLabel: 'Cerrar turno',
    onConfirm: (raw) => {
      const actualCash = Math.max(0, safeNumber(raw));
      shift.expectedCash = breakdown.expected;
      shift.actualCash = actualCash;
      shift.difference = actualCash - breakdown.expected;
      shift.closedAt = new Date().toISOString();
      shift.status = 'closed';
      addLog('Turno cerrado', `${shift.number} · Diferencia ${formatCurrency(shift.difference)}`);
      persist();
      render();
      return true;
    }
  });
}

function returnSale(saleId) {
  if (!requireCapability('return.sales', 'Tu rol no puede procesar devoluciones.')) return;
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale || sale.status === 'returned') return;
  if (!confirm(`Se devolvera la venta ${sale.number}. El inventario regresara a stock. ¿Continuar?`)) return;

  sale.status = 'returned';
  sale.returnedAt = new Date().toISOString();

  sale.items.forEach((item) => {
    const product = getProductById(item.productId);
    if (product) {
      product.stock += item.quantity;
      addStockMovement({ productId: product.id, productName: product.name, type: 'devolucion', quantity: item.quantity, userName: getActiveUser().name, reference: sale.number, note: 'Devolucion completa de venta' });
    }
  });

  const customer = getCustomerById(sale.customerId);
  if (customer && customer.id !== 'walkin') {
    customer.points = Math.max(0, safeNumber(customer.points) - safeNumber(sale.pointsEarned));
    if (sale.saleMode === 'credito') customer.balance = Math.max(0, safeNumber(customer.balance) - safeNumber(sale.total));
  }

  const returnNumber = formatDocumentNumber('DEV', nextCounter('return'));
  const shiftId = sale.shiftId || getOpenShift()?.id || '';
  const cashPortion = getCashInFromSale(sale);
  state.returns.push({ id: uid('return'), number: returnNumber, saleId: sale.id, saleNumber: sale.number, amount: sale.total, cashPortion, createdAt: sale.returnedAt, userName: getActiveUser().name, shiftId, paymentMethod: sale.paymentMethod });
  if (cashPortion > 0 && shiftId) {
    addCashMovement({ type: 'devolucion_efectivo', amount: cashPortion, direction: 'out', reference: sale.number, note: 'Salida por devolucion', shiftId });
  }
  addLog('Venta devuelta', `${sale.number} · ${formatCurrency(sale.total)}`);
  persist();
  render();
}

function printTodayClosure() {
  const today = getTodayKey();
  const sales = getActiveSales().filter((sale) => sale.createdAt.startsWith(today));
  const returns = state.returns.filter((entry) => entry.createdAt.startsWith(today));
  const currentShift = getOpenShift();
  const lastClosedShift = [...state.shifts].filter((shift) => shift.status === 'closed').sort(sortByDateDesc('closedAt'))[0];
  const shift = currentShift || lastClosedShift;
  const breakdown = shift ? getCashBreakdown(shift.id) : null;

  openPrintWindow('Cierre Diario', `
    <h1>${escapeHtml(state.settings.businessName)} - Cierre Diario</h1>
    <p>${formatDateTime(new Date().toISOString())}</p>
    <hr />
    <p>Ventas del dia: <strong>${sales.length}</strong></p>
    <p>Total vendido: <strong>${formatCurrency(sumBy(sales, 'total'))}</strong></p>
    <p>Ganancia estimada: <strong>${formatCurrency(sumBy(sales, 'profit'))}</strong></p>
    <p>Devoluciones del dia: <strong>${returns.length}</strong></p>
    <p>Cuentas por cobrar: <strong>${formatCurrency(getReceivablesTotal())}</strong></p>
    <p>Cuentas por pagar: <strong>${formatCurrency(getPayablesTotal())}</strong></p>
    <hr />
    ${shift && breakdown ? `
      <p>Turno de referencia: <strong>${escapeHtml(shift.number)}</strong></p>
      <p>Caja inicial: <strong>${formatCurrency(breakdown.opening)}</strong></p>
      <p>Ventas en efectivo: <strong>${formatCurrency(breakdown.salesIn)}</strong></p>
      <p>Abonos de clientes: <strong>${formatCurrency(breakdown.paymentsIn)}</strong></p>
      <p>Ingresos manuales: <strong>${formatCurrency(breakdown.manualIn)}</strong></p>
      <p>Compras contado: <strong>${formatCurrency(breakdown.purchaseOut)}</strong></p>
      <p>Pagos a proveedores: <strong>${formatCurrency(breakdown.payableOut)}</strong></p>
      <p>Devoluciones efectivo: <strong>${formatCurrency(breakdown.returnsOut)}</strong></p>
      <p>Salidas manuales: <strong>${formatCurrency(breakdown.manualOut)}</strong></p>
      <p>Efectivo esperado: <strong>${formatCurrency(shift.status === 'open' ? breakdown.expected : shift.expectedCash)}</strong></p>
      <p>Efectivo real: <strong>${formatCurrency(shift.actualCash || 0)}</strong></p>
      <p>Diferencia: <strong>${formatCurrency(shift.difference || 0)}</strong></p>
    ` : '<p>No hay turno registrado todavia.</p>'}
  `, state.settings.accentColor);
}

function initializeProductEnhancements() {
  ensureEnhancementState();
  bindEnhancedShortcuts();
}

initializeProductEnhancements();

function getRoleAccessMap() {
  return {
    admin: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock',
      'manage.users', 'manage.settings', 'manage.templates', 'manage.reset'
    ],
    gerente: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock'
    ],
    cajero: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.hold', 'manage.shifts'
    ]
  };
}

function applyRoleUi() {
  const user = getActiveUser();
  const ui = getEnhancementElements();
  if (ui.sidebarActiveUser) ui.sidebarActiveUser.textContent = user.name;
  if (ui.sidebarActiveRole) ui.sidebarActiveRole.textContent = `Rol ${user.role}`;
  if (elements.heroUserTag) elements.heroUserTag.textContent = `Vendedor: ${user.name} · ${user.role}`;

  renderPermissionSummary();
  toggleNavPermissions();

  setFormState(elements.customerForm, hasCapability('manage.customers'));
  setButtonsByText(elements.customersList, ['Editar', 'Eliminar'], hasCapability('manage.customers'));
  setButtonsByText(elements.receivablesList, ['Abonar'], hasCapability('manage.receivables'));

  setFormState(elements.supplierForm, hasCapability('manage.suppliers'));
  setButtonsByText(elements.suppliersList, ['Editar', 'Eliminar'], hasCapability('manage.suppliers'));

  setFormState(elements.purchaseForm, hasCapability('manage.purchases'));
  setButtonsByText(elements.payablesList, ['Abonar'], hasCapability('manage.purchases'));

  setFormState(elements.productForm, hasCapability('manage.products'));
  setButtonsByText(elements.inventoryTable, ['Editar', 'Stock', 'Eliminar'], hasCapability('manage.products'));

  setFormState(elements.settingsForm, hasCapability('manage.settings'));
  setDisabled(elements.logoInput, !hasCapability('manage.settings'));
  setDisabled(elements.removeLogoBtn, !hasCapability('manage.settings'));

  setFormState(elements.userForm, hasCapability('manage.users'));
  setDisabled(elements.activeUserSelect, false);
  setButtonsByText(elements.usersList, ['Editar', 'Eliminar'], hasCapability('manage.users'));

  setDisabled(elements.seedTemplateBtn, !hasCapability('manage.templates'));
  setDisabled(elements.resetAppBtn, !hasCapability('manage.reset'));
  setDisabled(elements.saveHoldBtn, !hasCapability('apply.hold'));
  setDisabled(elements.checkoutBtn, !hasCapability('sell'));
  setDisabled(elements.discountType, !hasCapability('apply.discount'));
  setDisabled(elements.discountValue, !hasCapability('apply.discount'));
  setDisabled(elements.openShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.closeShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.printClosureBtn, !hasCapability('manage.shifts'));

  const canUseCredit = hasCapability('apply.credit');
  [...elements.saleMode.options].forEach((option) => {
    if (option.value === 'credito') option.disabled = !canUseCredit;
  });
  if (!canUseCredit && elements.saleMode.value === 'credito') elements.saleMode.value = 'contado';

  setButtonsByText(elements.salesHistory, ['Devolver'], hasCapability('return.sales'));
}

function changeActiveUser() {
  state.settings.activeUserId = elements.activeUserSelect.value;
  persist();
  render();
}

function renderSelects() {
  const selectedCustomer = elements.customerSelect.value || 'walkin';
  const selectedSeller = elements.sellerSelect.value || state.settings.activeUserId;
  const selectedSupplier = elements.purchaseSupplierSelect.value || '';
  const selectedProduct = elements.purchaseProductSelect.value || '';
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  const userOptions = state.users.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.role)}</option>`).join('');

  elements.customerSelect.innerHTML = state.customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('');
  elements.sellerSelect.innerHTML = userOptions;
  elements.activeUserSelect.innerHTML = userOptions;
  if (sidebarUserSwitch) sidebarUserSwitch.innerHTML = userOptions;
  elements.purchaseSupplierSelect.innerHTML = state.suppliers.length ? state.suppliers.map((supplier) => `<option value="${supplier.id}">${escapeHtml(supplier.name)}</option>`).join('') : '<option value="">Primero crea un proveedor</option>';
  elements.purchaseProductSelect.innerHTML = state.products.length ? state.products.map((product) => `<option value="${product.id}">${escapeHtml(product.name)}</option>`).join('') : '<option value="">Sin productos</option>';

  elements.customerSelect.value = state.customers.some((customer) => customer.id === selectedCustomer) ? selectedCustomer : 'walkin';
  elements.sellerSelect.value = state.users.some((user) => user.id === selectedSeller) ? selectedSeller : state.settings.activeUserId;
  elements.activeUserSelect.value = state.settings.activeUserId;
  if (sidebarUserSwitch) sidebarUserSwitch.value = state.settings.activeUserId;
  if (state.suppliers.some((supplier) => supplier.id === selectedSupplier)) elements.purchaseSupplierSelect.value = selectedSupplier;
  if (state.products.some((product) => product.id === selectedProduct)) elements.purchaseProductSelect.value = selectedProduct;
}

function restoreActiveUserSelection(userId) {
  if (elements.activeUserSelect) elements.activeUserSelect.value = userId;
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  if (sidebarUserSwitch) sidebarUserSwitch.value = userId;
}

function changeActiveUser(event) {
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  const previousId = state.settings.activeUserId;
  const nextId = event?.target?.value || sidebarUserSwitch?.value || elements.activeUserSelect.value;
  if (!state.users.some((user) => user.id === nextId)) return;
  if (nextId === previousId) return;

  const nextUser = getUserById(nextId);
  if (!nextUser?.pin) {
    alert('Este usuario no tiene PIN. Configuralo en Configuracion > Equipo.');
    restoreActiveUserSelection(previousId);
    return;
  }
  const enteredPin = prompt(`PIN de ${nextUser.name}:`, '');
  if (enteredPin === null) {
    restoreActiveUserSelection(previousId);
    return;
  }
  if (enteredPin.trim() !== String(nextUser.pin)) {
    alert('PIN incorrecto.');
    restoreActiveUserSelection(previousId);
    return;
  }
  state.settings.activeUserId = nextId;
  persist();
  render();
}

function bindSidebarUserSwitcher() {
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  if (!sidebarUserSwitch || sidebarUserSwitch.dataset.bound === 'true') return;
  sidebarUserSwitch.addEventListener('change', changeActiveUser);
  sidebarUserSwitch.dataset.bound = 'true';
}

function applyRoleUi() {
  const user = getActiveUser();
  const ui = getEnhancementElements();
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  if (ui.sidebarActiveUser) ui.sidebarActiveUser.textContent = user.name;
  if (ui.sidebarActiveRole) ui.sidebarActiveRole.textContent = `Rol ${user.role}`;
  if (elements.heroUserTag) elements.heroUserTag.textContent = `Vendedor: ${user.name} · ${user.role}`;

  renderPermissionSummary();
  toggleNavPermissions();

  setFormState(elements.customerForm, hasCapability('manage.customers'));
  setButtonsByText(elements.customersList, ['Editar', 'Eliminar'], hasCapability('manage.customers'));
  setButtonsByText(elements.receivablesList, ['Abonar'], hasCapability('manage.receivables'));

  setFormState(elements.supplierForm, hasCapability('manage.suppliers'));
  setButtonsByText(elements.suppliersList, ['Editar', 'Eliminar'], hasCapability('manage.suppliers'));

  setFormState(elements.purchaseForm, hasCapability('manage.purchases'));
  setButtonsByText(elements.payablesList, ['Abonar'], hasCapability('manage.purchases'));

  setFormState(elements.productForm, hasCapability('manage.products'));
  setButtonsByText(elements.inventoryTable, ['Editar', 'Stock', 'Eliminar'], hasCapability('manage.products'));

  setFormState(elements.settingsForm, hasCapability('manage.settings'));
  setDisabled(elements.logoInput, !hasCapability('manage.settings'));
  setDisabled(elements.removeLogoBtn, !hasCapability('manage.settings'));

  setFormState(elements.userForm, hasCapability('manage.users'));
  setDisabled(elements.activeUserSelect, false);
  if (sidebarUserSwitch) sidebarUserSwitch.disabled = false;
  setButtonsByText(elements.usersList, ['Editar', 'Eliminar'], hasCapability('manage.users'));

  setDisabled(elements.seedTemplateBtn, !hasCapability('manage.templates'));
  setDisabled(elements.resetAppBtn, !hasCapability('manage.reset'));
  setDisabled(elements.saveHoldBtn, !hasCapability('apply.hold'));
  setDisabled(elements.checkoutBtn, !hasCapability('sell'));
  setDisabled(elements.discountType, !hasCapability('apply.discount'));
  setDisabled(elements.discountValue, !hasCapability('apply.discount'));
  setDisabled(elements.openShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.closeShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.printClosureBtn, !hasCapability('manage.shifts'));

  const canUseCredit = hasCapability('apply.credit');
  [...elements.saleMode.options].forEach((option) => {
    if (option.value === 'credito') option.disabled = !canUseCredit;
  });
  if (!canUseCredit && elements.saleMode.value === 'credito') elements.saleMode.value = 'contado';

  setButtonsByText(elements.salesHistory, ['Devolver'], hasCapability('return.sales'));
}

bindSidebarUserSwitcher();

function runRenderPipeline() {
  ensureBaseRecords();
  ensureEnhancementState();
  renderBranding();
  renderTenantControls();
  renderSelects();
  renderDashboard();
  renderCatalog();
  renderCart();
  renderCustomers();
  renderReceivables();
  renderSuppliers();
  renderPayables();
  renderPurchases();
  renderInventory();
  renderReports();
  renderUsers();
  syncSettingsForm();
  applyRoleUi();
  applyDemoModeUi();
  applyLotTrackingUi();
  renderShortcutList();
  renderCashSummary();
  renderBackups();
  renderSyncStatus();
}

function render() {
  try {
    runRenderPipeline();
  } catch (error) {
    console.error('Omega POS render failure', error);

    if (!window.__omegaRenderRecovered) {
      window.__omegaRenderRecovered = true;
      rebuildCoreState();
      try {
        runRenderPipeline();
        persist();
        alert('Se corrigieron inconsistencias locales y el POS se recargo automaticamente.');
        return;
      } catch (recoveryError) {
        console.error('Omega POS recovery failure', recoveryError);
      }
    }

    alert('Se detecto un problema con los datos locales. Si algo sigue en blanco, usa Exportar datos JSON y luego Reiniciar demo.');
  }
}

function sanitizeObjectArray(value) {
  return Array.isArray(value) ? value.filter((entry) => entry && typeof entry === 'object') : [];
}

function sanitizeStringArray(value) {
  return Array.isArray(value)
    ? value.map((entry) => String(entry || '').trim()).filter(Boolean)
    : [];
}

function dedupeItemsById(value, prefix = 'item') {
  const seen = new Set();
  return sanitizeObjectArray(value).reduce((acc, entry) => {
    const id = String(entry?.id || uid(prefix)).trim() || uid(prefix);
    if (seen.has(id)) return acc;
    seen.add(id);
    acc.push({ ...entry, id });
    return acc;
  }, []);
}

function sanitizeTenantMap(value) {
  if (!value || typeof value !== 'object') return {};
  if (Array.isArray(value)) {
    return value.reduce((acc, tenant) => {
      if (!tenant || typeof tenant !== 'object') return acc;
      const id = tenant.id || uid('tenant');
      acc[id] = { ...tenant, id };
      return acc;
    }, {});
  }
  return Object.entries(value).reduce((acc, [key, tenant]) => {
    if (!tenant || typeof tenant !== 'object') return acc;
    const id = tenant.id || key || uid('tenant');
    acc[id] = { ...tenant, id };
    return acc;
  }, {});
}

function sanitizeBranchList(value) {
  return dedupeItemsById(value, 'branch').map((branch) => ({
    id: branch.id || uid('branch'),
    name: String(branch.name || 'Sucursal principal').trim() || 'Sucursal principal',
    createdAt: branch.createdAt || new Date().toISOString()
  }));
}

function ensureTenantState() {
  const base = deepClone(defaultState);
  state.appSettings = { ...base.appSettings, ...(state.appSettings && typeof state.appSettings === 'object' ? state.appSettings : {}) };

  if (state.settings && state.settings.demoMode !== undefined) {
    state.appSettings.demoMode = Boolean(state.settings.demoMode);
    delete state.settings.demoMode;
  }

  state.tenants = sanitizeTenantMap(state.tenants);
  state.stores = state.stores && typeof state.stores === 'object' && !Array.isArray(state.stores) ? state.stores : {};

  const hasStores = Object.keys(state.stores).length > 0;
  const legacySnapshot = !hasStores ? snapshotActiveStore() : null;

  if (!Object.keys(state.tenants).length) {
    const tenantName = (state.settings?.businessName || base.settings.businessName || 'Empresa principal').trim();
    const tenant = buildTenant(tenantName || 'Empresa principal');
    const branch = buildBranch('Sucursal principal');
    tenant.branches = [branch];
    state.tenants[tenant.id] = tenant;
    state.activeTenantId = tenant.id;
    state.activeBranchId = branch.id;
  }

  if (!state.activeTenantId || !state.tenants[state.activeTenantId]) {
    state.activeTenantId = Object.keys(state.tenants)[0];
  }

  const tenant = state.tenants[state.activeTenantId];
  tenant.name = String(tenant.name || 'Empresa principal').trim() || 'Empresa principal';
  tenant.branches = sanitizeBranchList(tenant.branches);
  if (!tenant.branches.length) tenant.branches = [buildBranch('Sucursal principal')];

  if (!state.activeBranchId || !tenant.branches.some((branch) => branch.id === state.activeBranchId)) {
    state.activeBranchId = tenant.branches[0].id;
  }

  const storeKey = getStoreKey(state.activeTenantId, state.activeBranchId);
  const existingStore = state.stores[storeKey];
  if (!existingStore || typeof existingStore !== 'object' || Array.isArray(existingStore)) {
    state.stores[storeKey] = legacySnapshot || createEmptyStore({ businessName: tenant.name });
  }

  applyStoreToState(state.stores[storeKey]);
}

function ensureBaseRecords() {
  const base = deepClone(defaultState);
  ensureTenantState();

  state.appSettings = { ...base.appSettings, ...(state.appSettings && typeof state.appSettings === 'object' ? state.appSettings : {}) };
  state.appSettings.showPlatformBrand = state.appSettings.showPlatformBrand !== undefined ? Boolean(state.appSettings.showPlatformBrand) : base.appSettings.showPlatformBrand;
  state.appSettings.demoMode = state.appSettings.demoMode !== undefined ? Boolean(state.appSettings.demoMode) : base.appSettings.demoMode;
  state.appSettings.backupEnabled = state.appSettings.backupEnabled !== undefined ? Boolean(state.appSettings.backupEnabled) : base.appSettings.backupEnabled;
  state.appSettings.backupIntervalHours = Math.max(1, Math.round(safeNumber(state.appSettings.backupIntervalHours || base.appSettings.backupIntervalHours)));
  state.appSettings.autoLockMinutes = Math.max(0, Math.round(safeNumber(state.appSettings.autoLockMinutes ?? base.appSettings.autoLockMinutes)));
  state.appSettings.offlineMode = state.appSettings.offlineMode !== undefined ? Boolean(state.appSettings.offlineMode) : base.appSettings.offlineMode;

  state.settings = { ...base.settings, ...(state.settings && typeof state.settings === 'object' ? state.settings : {}) };
  state.settings.customBusinessTypes = sanitizeStringArray(state.settings.customBusinessTypes);
  state.settings.restaurantTables = parseRestaurantTablesInput(Array.isArray(state.settings.restaurantTables) ? state.settings.restaurantTables.join(', ') : state.settings.restaurantTables);
  state.settings.currencyCode = state.settings.currencyCode || base.settings.currencyCode;
  state.settings.currencyLocale = state.settings.currencyLocale || base.settings.currencyLocale;
  state.settings.fiscalEnabled = state.settings.fiscalEnabled !== undefined ? Boolean(state.settings.fiscalEnabled) : base.settings.fiscalEnabled;
  state.settings.fiscalCountry = state.settings.fiscalCountry || base.settings.fiscalCountry;
  state.settings.fiscalId = state.settings.fiscalId || '';
  state.settings.fiscalSeries = state.settings.fiscalSeries || '';
  state.settings.fiscalResolution = state.settings.fiscalResolution || '';
  state.settings.fiscalNote = state.settings.fiscalNote || '';
  state.settings.lotTrackingEnabled = state.settings.lotTrackingEnabled !== undefined ? Boolean(state.settings.lotTrackingEnabled) : base.settings.lotTrackingEnabled;
  state.settings.businessType = resolveBusinessTypeValue(state.settings.businessType || base.settings.businessType);

  const normalizedType = normalizeBusinessType(state.settings.businessType);
  if (normalizedType) {
    const baseMatch = businessTypeOptions.find((option) => normalizeBusinessType(option.value) === normalizedType);
    const customMatch = state.settings.customBusinessTypes.find((entry) => normalizeBusinessType(entry) === normalizedType);
    if (baseMatch) state.settings.businessType = baseMatch.value;
    if (customMatch) state.settings.businessType = customMatch;
    if (!baseMatch && !customMatch) state.settings.customBusinessTypes.push(state.settings.businessType);
  }

  state.counters = { ...base.counters, ...(state.counters && typeof state.counters === 'object' ? state.counters : {}) };
  state.products = sanitizeObjectArray(state.products);
  state.sales = sanitizeObjectArray(state.sales);
  state.cart = sanitizeObjectArray(state.cart);
  state.customers = sanitizeObjectArray(state.customers);
  state.suppliers = sanitizeObjectArray(state.suppliers);
  state.purchases = sanitizeObjectArray(state.purchases);
  state.returns = sanitizeObjectArray(state.returns);
  state.users = sanitizeObjectArray(state.users);
  state.holds = sanitizeObjectArray(state.holds);
  state.logs = sanitizeObjectArray(state.logs);
  state.stockMovements = sanitizeObjectArray(state.stockMovements);
  state.shifts = sanitizeObjectArray(state.shifts);
  state.receivablePayments = sanitizeObjectArray(state.receivablePayments);
  state.payablePayments = sanitizeObjectArray(state.payablePayments);
  state.cashMovements = sanitizeObjectArray(state.cashMovements);
  state.backups = sanitizeObjectArray(state.backups);
  state.syncQueue = sanitizeObjectArray(state.syncQueue);

  if (!state.customers.some((customer) => customer.id === 'walkin')) state.customers.unshift(defaultCustomer());
  if (!state.users.length) state.users.push(defaultUser());

  state.customers = state.customers.map((customer) => {
    const entry = customer || {};
    return {
      id: entry.id || uid('customer'),
      name: entry.name || 'Cliente sin nombre',
      phone: entry.phone || '',
      email: entry.email || '',
      address: entry.address || '',
      notes: entry.notes || '',
      creditLimit: safeNumber(entry.creditLimit),
      points: safeNumber(entry.points),
      balance: safeNumber(entry.balance),
      isDefault: Boolean(entry.isDefault)
    };
  });

  state.suppliers = state.suppliers.map((supplier) => {
    const entry = supplier || {};
    return {
      id: entry.id || uid('supplier'),
      name: entry.name || 'Proveedor sin nombre',
      contact: entry.contact || '',
      phone: entry.phone || '',
      address: entry.address || ''
    };
  });

  state.users = state.users.map((user, index) => {
    const entry = user || {};
    const rawPin = entry.pin !== undefined && entry.pin !== null ? String(entry.pin).trim() : '';
    const fallbackPin = index === 0 ? '1234' : '';
    const role = normalizeUserRole(entry.role || (index === 0 ? 'programador' : 'cajero'));
    return {
      id: entry.id || (index === 0 ? 'admin-user' : uid('user')),
      name: entry.name || (index === 0 ? 'Programador' : `Usuario ${index + 1}`),
      role,
      pin: rawPin || fallbackPin
    };
  });
  state.users = dedupeItemsById(state.users, 'user');

  if (!state.users.some((user) => user.role === 'programador')) {
    const seedUser = state.users.find((user) => user.id === 'admin-user') || state.users[0];
    if (seedUser) {
      seedUser.role = 'programador';
      if (!seedUser.name || seedUser.name === 'Administrador') seedUser.name = 'Programador';
      if (!seedUser.pin) seedUser.pin = '1234';
    }
  }

  syncGlobalProgramadorUsers();
  syncTenantOwnerUsers(state.activeTenantId);

  state.products = state.products.map((product) => {
    const entry = product || {};
    return {
      id: entry.id || uid('product'),
      name: entry.name || 'Producto',
      category: entry.category || 'General',
      barcode: entry.barcode || generateBarcode(),
      sku: entry.sku || '',
      unit: entry.unit || 'unidad',
      lotCode: entry.lotCode || '',
      expiryDate: entry.expiryDate || '',
      price: safeNumber(entry.price),
      cost: safeNumber(entry.cost),
      stock: Math.max(0, Math.round(safeNumber(entry.stock))),
      minStock: Math.max(0, Math.round(safeNumber(entry.minStock || 0)))
    };
  });

  state.cart = state.cart.map((item) => {
    const entry = item || {};
    return {
      id: entry.id || uid('cart'),
      productId: entry.productId,
      name: entry.name || 'Producto',
      barcode: entry.barcode || '',
      price: safeNumber(entry.price),
      cost: safeNumber(entry.cost),
      quantity: Math.max(1, Math.round(safeNumber(entry.quantity || 1))),
      lineDiscount: Math.max(0, safeNumber(entry.lineDiscount || 0)),
      unit: entry.unit || 'unidad'
    };
  }).filter((item) => item.productId);

  state.sales = state.sales.map((sale) => {
    const entry = sale || {};
    return {
      ...entry,
      items: sanitizeObjectArray(entry.items),
      total: safeNumber(entry.total),
      taxAmount: safeNumber(entry.taxAmount),
      discountAmount: safeNumber(entry.discountAmount),
      lineDiscountAmount: safeNumber(entry.lineDiscountAmount),
      subtotal: safeNumber(entry.subtotal),
      totalCost: safeNumber(entry.totalCost),
      profit: safeNumber(entry.profit),
      pointsEarned: safeNumber(entry.pointsEarned),
      status: entry.status || (entry.returnedAt ? 'returned' : 'completed')
    };
  });

  state.purchases = state.purchases.map((purchase) => {
    const entry = purchase || {};
    return {
      ...entry,
      total: safeNumber(entry.total),
      quantity: Math.max(1, Math.round(safeNumber(entry.quantity || 1))),
      unitCost: safeNumber(entry.unitCost),
      balance: safeNumber(entry.balance),
      status: entry.status || (safeNumber(entry.balance) > 0 ? 'pendiente' : 'pagado')
    };
  });

  state.returns = state.returns.map((entry) => ({ ...entry, amount: safeNumber(entry.amount) }));
  state.holds = state.holds.map((hold) => ({
    ...hold,
    items: sanitizeObjectArray(hold.items),
    total: safeNumber(hold.total),
    discountValue: safeNumber(hold.discountValue),
    cashReceived: safeNumber(hold.cashReceived),
    mixedAmount: safeNumber(hold.mixedAmount)
  }));
  state.shifts = state.shifts.map((shift) => ({
    ...shift,
    openingCash: safeNumber(shift.openingCash),
    expectedCash: safeNumber(shift.expectedCash),
    actualCash: safeNumber(shift.actualCash),
    difference: safeNumber(shift.difference),
    status: shift.status || 'closed'
  }));

  if (!state.settings.activeUserId || !state.users.some((user) => user.id === state.settings.activeUserId)) {
    state.settings.activeUserId = state.users[0].id;
  }
}

function optimizeLogoFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !String(file.type || '').startsWith('image/')) {
      reject(new Error('Archivo de imagen no valido.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = reader.result;
      if (file.type === 'image/svg+xml' || file.size <= 350000) {
        resolve(rawDataUrl);
        return;
      }

      const image = new Image();
      image.onload = () => {
        const maxSide = 320;
        const scale = Math.min(1, maxSide / Math.max(image.width || 1, image.height || 1));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (!context) {
          resolve(rawDataUrl);
          return;
        }
        context.clearRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        let dataUrl = canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', file.type === 'image/png' ? undefined : 0.82);
        if (dataUrl.length > 350000) dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        resolve(dataUrl || rawDataUrl);
      };
      image.onerror = () => resolve(rawDataUrl);
      image.src = rawDataUrl;
    };
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.readAsDataURL(file);
  });
}

function getRoleAccessMap() {
  return {
    programador: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock',
      'manage.users', 'manage.settings', 'manage.templates', 'manage.reset', 'manage.platform', 'manage.tenants', 'manage.business.type', 'switch.branches'
    ],
    dueno: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports', 'view.settings',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock',
      'manage.users', 'manage.settings', 'switch.branches'
    ],
    gerente: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.purchases', 'view.inventory', 'view.reports',
      'sell', 'apply.discount', 'apply.credit', 'apply.hold', 'return.sales', 'manage.shifts', 'manage.receivables',
      'manage.customers', 'manage.suppliers', 'manage.purchases', 'manage.products', 'adjust.stock'
    ],
    cajero: [
      'view.dashboard', 'view.sales', 'view.customers', 'view.reports',
      'sell', 'apply.discount', 'apply.hold', 'manage.shifts'
    ],
    mesero: [
      'view.dashboard', 'view.sales', 'apply.hold'
    ]
  };
}

function getRoleCapabilities(role = getActiveUser()?.role || 'cajero') {
  const map = getRoleAccessMap();
  const normalizedRole = normalizeUserRole(role);
  return map[normalizedRole] || map.cajero;
}

function getOperationalUsers() {
  const users = Array.isArray(state.users) ? state.users : [];
  const operational = users.filter((user) => hasCapability('sell', user.role) || hasCapability('apply.hold', user.role));
  const preferred = operational.filter((user) => normalizeUserRole(user.role) !== 'programador');
  return preferred.length ? preferred : (operational.length ? operational : users);
}

function resolveSellerSelection(preferredId = '') {
  const sellerUsers = getOperationalUsers();
  const activeUserId = state.settings.activeUserId;
  if (preferredId && sellerUsers.some((user) => user.id === preferredId)) return preferredId;
  if (activeUserId && sellerUsers.some((user) => user.id === activeUserId)) return activeUserId;
  return sellerUsers[0]?.id || activeUserId || '';
}

function hasCapability(capability, role = getActiveUser()?.role || 'cajero') {
  return getRoleCapabilities(role).includes(capability);
}

function requireCapability(capability, message) {
  if (hasCapability(capability)) return true;
  alert(message || 'Tu rol no tiene permiso para esta accion.');
  return false;
}

function getRestaurantTables() {
  const raw = Array.isArray(state.settings?.restaurantTables) ? state.settings.restaurantTables : [];
  const unique = [];
  raw.forEach((entry) => {
    const value = String(entry || '').trim();
    if (!value) return;
    if (unique.some((item) => item.toLowerCase() === value.toLowerCase())) return;
    unique.push(value);
  });
  return unique;
}

function parseRestaurantTablesInput(raw) {
  return String(raw || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .filter((entry, index, array) => array.findIndex((item) => item.toLowerCase() === entry.toLowerCase()) === index)
    .slice(0, 60);
}

function isMeseroOrderMode(user = getActiveUser()) {
  return Boolean(user) && isRestaurantBusiness() && user.role === 'mesero';
}

function renderRestaurantTableOptions() {
  if (!elements.tableOptions) return;
  const tables = getRestaurantTables();
  elements.tableOptions.innerHTML = tables.map((table) => `<option value="${escapeHtml(table)}"></option>`).join('');
}

function syncUserRoleOptions() {
  if (!elements.userRoleField) return;
  const canManagePlatform = hasCapability('manage.platform');
  const restaurantMode = isRestaurantBusiness();
  [...elements.userRoleField.options].forEach((option) => {
    if (option.value === 'programador') option.disabled = !canManagePlatform;
    if (option.value === 'dueno') option.disabled = !canManagePlatform;
    if (option.value === 'mesero') option.disabled = !restaurantMode;
  });
  const currentValue = elements.userRoleField.value;
  if (currentValue === 'mesero' && !restaurantMode) {
    elements.userRoleField.value = 'cajero';
  }
}

function renderRestaurantUiState() {
  const restaurantMode = isRestaurantBusiness();
  const meseroMode = isMeseroOrderMode();

  if (elements.tableNumber) {
    elements.tableNumber.classList.toggle('hidden', !restaurantMode);
    if (!restaurantMode) elements.tableNumber.value = '';
  }
  if (elements.restaurantTablesWrapper) {
    elements.restaurantTablesWrapper.classList.toggle('hidden', !restaurantMode);
  }
  if (elements.customerName) {
    elements.customerName.placeholder = restaurantMode
      ? 'Nota del pedido o nombre del cliente'
      : 'Nota o cliente rapido opcional';
  }
  if (elements.saveHoldBtn) {
    elements.saveHoldBtn.textContent = restaurantMode
      ? (meseroMode ? 'Enviar pedido' : 'Guardar pedido')
      : 'Guardar HOLD';
  }
  if (elements.checkoutBtn) {
    elements.checkoutBtn.textContent = restaurantMode ? 'Cobrar mesa' : 'Cobrar venta';
  }
  renderRestaurantTableOptions();
}

function canAccessHold(hold) {
  if (!hold) return false;
  const user = getActiveUser();
  if (!user) return false;
  if (hasCapability('sell') || hasCapability('manage.users') || hasCapability('manage.settings')) return true;
  if (user.role === 'mesero') return hold.sellerId === user.id;
  return hasCapability('apply.hold');
}

function renderTenantControls() {
  if (!elements.tenantSelect || !elements.branchSelect) return;
  const tenants = Object.values(state.tenants || {});
  const sidebarBranchSwitch = elements.sidebarBranchSwitch;
  if (!tenants.length) {
    elements.tenantSelect.innerHTML = `<option value="">${escapeHtml(state.settings.businessName || 'Empresa principal')}</option>`;
    elements.branchSelect.innerHTML = '<option value="">Sucursal principal</option>';
    if (sidebarBranchSwitch) {
      sidebarBranchSwitch.innerHTML = '<option value="">Sucursal principal</option>';
      sidebarBranchSwitch.value = '';
    }
    return;
  }

  const activeTenantId = tenants.some((tenant) => tenant.id === state.activeTenantId) ? state.activeTenantId : tenants[0].id;
  const activeTenant = state.tenants[activeTenantId];
  const branches = Array.isArray(activeTenant?.branches) && activeTenant.branches.length ? activeTenant.branches : [buildBranch('Sucursal principal')];
  if (!activeTenant.branches?.length) activeTenant.branches = branches;
  const activeBranchId = branches.some((branch) => branch.id === state.activeBranchId) ? state.activeBranchId : branches[0].id;

  state.activeTenantId = activeTenantId;
  state.activeBranchId = activeBranchId;

  elements.tenantSelect.innerHTML = tenants.length
    ? tenants.map((tenant) => `<option value="${tenant.id}">${escapeHtml(tenant.name)}</option>`).join('')
    : '<option value="">Sin empresas</option>';
  elements.tenantSelect.value = activeTenantId;
  const branchOptionsHtml = branches.length
    ? branches.map((branch) => `<option value="${branch.id}">${escapeHtml(branch.name)}</option>`).join('')
    : '<option value="">Sin sucursales</option>';
  elements.branchSelect.innerHTML = branchOptionsHtml;
  elements.branchSelect.value = activeBranchId;
  if (sidebarBranchSwitch) {
    sidebarBranchSwitch.innerHTML = branchOptionsHtml;
    sidebarBranchSwitch.value = activeBranchId;
    if (!sidebarBranchSwitch.value && branches[0]?.id) sidebarBranchSwitch.value = branches[0].id;
  }
}

function renderSelects() {
  const selectedCustomer = elements.customerSelect.value || 'walkin';
  const selectedSeller = elements.sellerSelect.value || state.settings.activeUserId;
  const selectedSupplier = elements.purchaseSupplierSelect.value || '';
  const selectedProduct = elements.purchaseProductSelect.value || '';
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  const sellerUsers = getOperationalUsers();
  const userOptions = state.users.length
    ? state.users.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.role)}</option>`).join('')
    : '<option value="">Sin usuarios</option>';
  const sellerOptions = sellerUsers.length
    ? sellerUsers.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} · ${escapeHtml(user.role)}</option>`).join('')
    : userOptions;

  elements.customerSelect.innerHTML = state.customers.length
    ? state.customers.map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`).join('')
    : '<option value="walkin">Consumidor final</option>';
  elements.sellerSelect.innerHTML = sellerOptions;
  elements.activeUserSelect.innerHTML = userOptions;
  if (sidebarUserSwitch) sidebarUserSwitch.innerHTML = userOptions;
  elements.purchaseSupplierSelect.innerHTML = state.suppliers.length
    ? state.suppliers.map((supplier) => `<option value="${supplier.id}">${escapeHtml(supplier.name)}</option>`).join('')
    : '<option value="">Primero crea un proveedor</option>';
  elements.purchaseProductSelect.innerHTML = state.products.length
    ? state.products.map((product) => `<option value="${product.id}">${escapeHtml(product.name)}</option>`).join('')
    : '<option value="">Sin productos</option>';

  elements.customerSelect.value = state.customers.some((customer) => customer.id === selectedCustomer) ? selectedCustomer : 'walkin';
  elements.sellerSelect.value = resolveSellerSelection(selectedSeller);
  elements.activeUserSelect.value = state.settings.activeUserId;
  if (sidebarUserSwitch) sidebarUserSwitch.value = state.settings.activeUserId;
  if (state.suppliers.some((supplier) => supplier.id === selectedSupplier)) elements.purchaseSupplierSelect.value = selectedSupplier;
  if (state.products.some((product) => product.id === selectedProduct)) elements.purchaseProductSelect.value = selectedProduct;

  syncUserRoleOptions();
}

function syncSettingsForm() {
  elements.businessName.value = state.settings.businessName;
  renderBusinessTypeOptions();
  elements.businessType.value = resolveBusinessTypeValue(state.settings.businessType);
  if (elements.restaurantTables) elements.restaurantTables.value = getRestaurantTables().join(', ');
  elements.businessSlogan.value = state.settings.slogan;
  elements.businessPhone.value = state.settings.phone;
  elements.businessAddress.value = state.settings.address;
  if (elements.currencyCode) elements.currencyCode.value = state.settings.currencyCode;
  if (elements.currencyLocale) elements.currencyLocale.value = state.settings.currencyLocale;
  if (elements.demoMode) elements.demoMode.checked = Boolean(state.appSettings?.demoMode);
  if (elements.platformBrandInput) elements.platformBrandInput.value = state.appSettings?.platformBrand || '';
  if (elements.platformNameInput) elements.platformNameInput.value = state.appSettings?.platformName || '';
  if (elements.platformTaglineInput) elements.platformTaglineInput.value = state.appSettings?.platformTagline || '';
  if (elements.showPlatformBrand) elements.showPlatformBrand.checked = Boolean(state.appSettings?.showPlatformBrand);
  if (elements.backupEnabled) elements.backupEnabled.checked = Boolean(state.appSettings?.backupEnabled);
  if (elements.backupInterval) elements.backupInterval.value = safeNumber(state.appSettings?.backupIntervalHours || 12);
  if (elements.autoLockMinutes) elements.autoLockMinutes.value = Math.max(0, Math.round(safeNumber(state.appSettings?.autoLockMinutes ?? defaultState.appSettings.autoLockMinutes)));
  if (elements.offlineMode) elements.offlineMode.checked = Boolean(state.appSettings?.offlineMode);
  if (elements.fiscalEnabled) elements.fiscalEnabled.checked = Boolean(state.settings.fiscalEnabled);
  if (elements.fiscalCountry) elements.fiscalCountry.value = state.settings.fiscalCountry || 'NI';
  if (elements.fiscalId) elements.fiscalId.value = state.settings.fiscalId || '';
  if (elements.fiscalSeries) elements.fiscalSeries.value = state.settings.fiscalSeries || '';
  if (elements.fiscalResolution) elements.fiscalResolution.value = state.settings.fiscalResolution || '';
  if (elements.fiscalNote) elements.fiscalNote.value = state.settings.fiscalNote || '';
  if (elements.lotTrackingEnabled) elements.lotTrackingEnabled.checked = Boolean(state.settings.lotTrackingEnabled);
  elements.taxRate.value = safeNumber(state.settings.taxRate);
  elements.accentColor.value = normalizeColor(state.settings.accentColor);
  elements.receiptFooter.value = state.settings.receiptFooter;
  renderRestaurantUiState();
  renderCloudConnectionStatus();
}

function renderUsers() {
  const roleOrder = ['programador', 'dueno', 'gerente', 'cajero', 'mesero'];
  const activeUserId = state.settings.activeUserId;
  const sortedUsers = [...state.users].sort((a, b) => {
    const aActive = a.id === activeUserId ? 0 : 1;
    const bActive = b.id === activeUserId ? 0 : 1;
    if (aActive !== bActive) return aActive - bActive;
    return roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role) || a.name.localeCompare(b.name, 'es');
  });
  const canManageUsers = hasCapability('manage.users');
  const canManagePlatform = hasCapability('manage.platform');

  elements.usersList.innerHTML = sortedUsers.length
    ? sortedUsers.map((user) => {
        const isProgrammer = user.role === 'programador';
        const isOwner = user.role === 'dueno';
        const isProtectedRole = isProgrammer || isOwner;
        const canEdit = canManageUsers && (!isProtectedRole || canManagePlatform);
        const programmerCount = state.users.filter((entry) => entry.role === 'programador').length;
        const ownerCount = state.users.filter((entry) => normalizeUserRole(entry.role) === 'dueno').length;
        const canDelete = canEdit && state.users.length > 1 && (!isProgrammer || programmerCount > 1) && (!isOwner || canManagePlatform || ownerCount > 1);
        const extraLabel = user.role === 'programador'
          ? 'Control de plataforma'
          : user.role === 'dueno'
          ? 'Control de sucursales'
          : (isRestaurantBusiness() && user.role === 'mesero'
          ? 'Emisor de pedidos'
          : (isRestaurantBusiness() && user.role === 'cajero' ? 'Caja / receptor' : 'Disponible para ventas'));
        const pinStatus = user.pin ? '' : ' · PIN sin configurar';

        return `
          <div class="user-row">
            <div class="user-main">
              <strong>${escapeHtml(user.name)}</strong>
              <div class="muted">${user.id === state.settings.activeUserId ? 'Usuario activo' : extraLabel}${pinStatus}</div>
            </div>
            <div class="user-side">
              <div class="user-meta">
                <span class="badge soft">${escapeHtml(user.role)}</span>
                <span class="badge soft">${user.pin ? 'PIN listo' : 'PIN pendiente'}</span>
              </div>
              <div class="row-actions user-actions">
                <button class="small-btn" onclick="omegaPos.editUser('${user.id}')" ${canEdit ? '' : 'disabled'}>Editar</button>
                ${canDelete ? `<button class="small-btn danger" onclick="omegaPos.deleteUser('${user.id}')">Eliminar</button>` : '<span class="badge soft">Protegido</span>'}
              </div>
            </div>
          </div>
        `;
      }).join('')
    : emptyState('No hay usuarios registrados.');
}

function resetUserFormState() {
  elements.userForm.reset();
  elements.userId.value = '';
  elements.userRoleField.value = 'cajero';
  if (elements.userPinField) {
    elements.userPinField.value = '';
    elements.userPinField.placeholder = 'Minimo 4 digitos';
  }
  syncUserRoleOptions();
}

function saveUserFromForm(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.users', 'Solo el dueno o programador pueden gestionar usuarios.')) return;

  const id = elements.userId.value.trim();
  const existing = state.users.find((user) => user.id === id);
  const rawPin = elements.userPinField ? elements.userPinField.value.trim() : '';
  const resolvedPin = rawPin || (existing ? String(existing.pin || '').trim() : '');
  const nextRole = normalizeUserRole(elements.userRoleField.value);

  if (nextRole === 'programador' && !hasCapability('manage.platform')) {
    alert('Solo el programador del POS puede crear o editar usuarios de tipo programador.');
    return;
  }
  if (nextRole === 'dueno' && !hasCapability('manage.platform') && !existing) {
    alert('Solo el programador del POS puede crear nuevos usuarios de tipo dueno.');
    return;
  }
  if (nextRole === 'mesero' && !isRestaurantBusiness()) {
    alert('El rol mesero solo se habilita cuando el rubro activo es restaurante o bar y restaurante.');
    return;
  }
  if (existing?.role === 'programador' && !hasCapability('manage.platform')) {
    alert('Solo el programador del POS puede modificar otro usuario programador.');
    return;
  }
  if (normalizeUserRole(existing?.role) === 'dueno' && !hasCapability('manage.platform') && existing?.id !== state.settings.activeUserId) {
    alert('Solo el programador del POS puede modificar otro usuario de tipo dueno.');
    return;
  }

  const payload = {
    id: id || uid('user'),
    name: elements.userNameField.value.trim(),
    role: nextRole,
    pin: resolvedPin
  };

  if (!payload.name) {
    alert('El usuario necesita nombre.');
    return;
  }
  if (!payload.pin) {
    alert('Asigna un PIN de acceso para el usuario.');
    return;
  }
  if (payload.pin.length < 4) {
    alert('El PIN debe tener al menos 4 digitos.');
    return;
  }
  if (!/^\d{4,}$/.test(payload.pin)) {
    alert('El PIN debe contener solo numeros y al menos 4 digitos.');
    return;
  }
  if (state.users.some((user) => user.id !== payload.id && String(user.pin || '').trim() === payload.pin)) {
    alert('Ese PIN ya esta en uso. Cada usuario debe tener un PIN unico.');
    return;
  }
  if (state.users.some((user) => user.id !== payload.id && String(user.name || '').trim().toLowerCase() === payload.name.toLowerCase())) {
    alert('Ya existe un usuario con ese nombre. Usa un nombre distinto para evitar confusiones.');
    return;
  }

  if (existing) {
    existing.name = payload.name;
    existing.role = payload.role;
    existing.pin = payload.pin;
    addLog('Usuario actualizado', existing.name);
  } else {
    state.users.push(payload);
    addLog('Usuario creado', payload.name);
  }

  if (payload.role === 'programador' || normalizeUserRole(existing?.role) === 'programador') {
    syncGlobalProgramadorUsers();
  }
  if (payload.role === 'dueno' || normalizeUserRole(existing?.role) === 'dueno') {
    syncTenantOwnerUsers(state.activeTenantId);
  }
  if (!state.settings.activeUserId) state.settings.activeUserId = payload.id;
  resetUserFormState();
  persist();
  render();
}

function deleteUser(userId) {
  if (!requireCapability('manage.users', 'Solo el dueno o programador pueden eliminar usuarios.')) return;
  const user = getUserById(userId);
  if (!user) return;
  if (state.users.length === 1) {
    alert('Debe existir al menos un usuario.');
    return;
  }
  if (user.role === 'programador' && !hasCapability('manage.platform')) {
    alert('Solo el programador del POS puede eliminar otro usuario programador.');
    return;
  }
  if (user.role === 'programador' && state.users.filter((entry) => entry.role === 'programador').length <= 1) {
    alert('Debe existir al menos un usuario con rol programador.');
    return;
  }
  if (normalizeUserRole(user.role) === 'dueno' && !hasCapability('manage.platform')) {
    alert('Solo el programador del POS puede eliminar usuarios de tipo dueno.');
    return;
  }
  if (normalizeUserRole(user.role) === 'dueno' && !hasCapability('manage.platform') && state.users.filter((entry) => normalizeUserRole(entry.role) === 'dueno').length <= 1) {
    alert('Debe existir al menos un usuario con rol dueno en el negocio.');
    return;
  }
  requestActionConfirmation({
    title: 'Eliminar usuario',
    eyebrow: 'Equipo y marca',
    message: `Se eliminara el usuario ${user.name}. Esta accion no se puede deshacer desde esta pantalla.`,
    confirmLabel: 'Eliminar',
    onConfirm: () => {
      state.users = state.users.filter((entry) => entry.id !== userId);
      if (normalizeUserRole(user.role) === 'programador') {
        Object.keys(state.stores || {}).forEach((storeKey) => {
          if (!Array.isArray(state.stores[storeKey]?.users)) return;
          state.stores[storeKey].users = state.stores[storeKey].users.filter((entry) => entry.id !== userId);
        });
      }
      if (normalizeUserRole(user.role) === 'dueno') {
        syncActiveTenantData();
        const tenant = getActiveTenant();
        if (tenant?.branches?.length) {
          tenant.branches.forEach((branch) => {
            const storeKey = getStoreKey(state.activeTenantId, branch.id);
            if (!state.stores?.[storeKey]?.users) return;
            state.stores[storeKey].users = state.stores[storeKey].users.filter((entry) => entry.id !== userId);
          });
        }
      }
      if (state.settings.activeUserId === userId) state.settings.activeUserId = state.users[0].id;
      addLog('Usuario eliminado', user.name);
      persist();
      render();
      return true;
    }
  });
}

function restoreActiveUserSelection(userId) {
  if (elements.activeUserSelect) elements.activeUserSelect.value = userId;
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  if (sidebarUserSwitch) sidebarUserSwitch.value = userId;
}

function changeActiveUser(event) {
  const previousId = state.settings.activeUserId;
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  const nextId = event?.target?.value || sidebarUserSwitch?.value || elements.activeUserSelect.value;

  if (!state.users.some((user) => user.id === nextId)) return;
  if (nextId === previousId) return;

  const nextUser = getUserById(nextId);
  if (!nextUser?.pin) {
    alert('Este usuario no tiene PIN configurado. Asignalo en Configuracion > Equipo y marca.');
    restoreActiveUserSelection(previousId);
    return;
  }
  openInputDialog({
    title: 'Cambiar usuario',
    eyebrow: 'Seguridad',
    message: `Ingresa el PIN de ${nextUser.name}.`,
    inputLabel: `PIN de ${nextUser.name}`,
    inputType: 'password',
    inputValue: '',
    confirmLabel: 'Entrar',
    onConfirm: (enteredPin) => {
      if (String(enteredPin || '').trim() !== String(nextUser.pin)) {
        alert('PIN incorrecto.');
        restoreActiveUserSelection(previousId);
        return false;
      }
      state.settings.activeUserId = nextId;
      persist();
      render();
      return true;
    },
    onCancel: () => restoreActiveUserSelection(previousId)
  });
}

function saveSettings(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.settings', 'Solo el dueno o programador pueden cambiar la configuracion.')) return;

  const previousBusinessType = resolveBusinessTypeValue(state.settings.businessType);
  const requestedBusinessType = resolveBusinessTypeValue(elements.businessType.value || previousBusinessType);
  const canManageBusinessType = hasCapability('manage.business.type');
  const nextBusinessType = canManageBusinessType ? requestedBusinessType : previousBusinessType;

  if (!canManageBusinessType && normalizeBusinessType(requestedBusinessType) !== normalizeBusinessType(previousBusinessType)) {
    alert('Solo el programador del POS puede cambiar el rubro o plantilla base del negocio.');
    elements.businessType.value = previousBusinessType;
  }
  const commitSettings = () => {
    state.settings.businessName = elements.businessName.value.trim() || defaultState.settings.businessName;
    state.settings.businessType = nextBusinessType;
    state.settings.restaurantTables = parseRestaurantTablesInput(elements.restaurantTables?.value);
    state.settings.slogan = elements.businessSlogan.value.trim() || defaultState.settings.slogan;
    state.settings.phone = elements.businessPhone.value.trim();
    state.settings.address = elements.businessAddress.value.trim();
    if (elements.currencyCode) state.settings.currencyCode = elements.currencyCode.value || defaultState.settings.currencyCode;
    if (elements.currencyLocale) state.settings.currencyLocale = elements.currencyLocale.value || defaultState.settings.currencyLocale;
    if (elements.fiscalEnabled) state.settings.fiscalEnabled = Boolean(elements.fiscalEnabled.checked);
    if (elements.fiscalCountry) state.settings.fiscalCountry = elements.fiscalCountry.value || defaultState.settings.fiscalCountry;
    if (elements.fiscalId) state.settings.fiscalId = elements.fiscalId.value.trim();
    if (elements.fiscalSeries) state.settings.fiscalSeries = elements.fiscalSeries.value.trim();
    if (elements.fiscalResolution) state.settings.fiscalResolution = elements.fiscalResolution.value.trim();
    if (elements.fiscalNote) state.settings.fiscalNote = elements.fiscalNote.value.trim();
    if (elements.lotTrackingEnabled) state.settings.lotTrackingEnabled = Boolean(elements.lotTrackingEnabled.checked);
    state.settings.taxRate = safeNumber(elements.taxRate.value);
    state.settings.accentColor = normalizeColor(elements.accentColor.value);
    state.settings.receiptFooter = elements.receiptFooter.value.trim() || defaultState.settings.receiptFooter;

    addLog('Configuracion actualizada', state.settings.businessName);
    persist();
    render();

    const typeChanged = normalizeBusinessType(previousBusinessType) !== normalizeBusinessType(nextBusinessType);
    const normalizedTemplate = normalizeBusinessType(nextBusinessType);
    if (typeChanged && !state.products.length && templates[normalizedTemplate]) {
      state.products = cloneTemplateProducts(nextBusinessType);
      persist();
      render();
    }
  };

  if (canManageBusinessType && normalizeBusinessType(previousBusinessType) !== normalizeBusinessType(nextBusinessType)) {
    requestSensitiveAction('cambiar el rubro base del negocio', commitSettings, () => {
      elements.businessType.value = previousBusinessType;
    });
    return;
  }

  commitSettings();
}

function savePlatformSettings(event) {
  if (event) event.preventDefault();
  if (!requireCapability('manage.platform', 'Solo el programador del POS puede cambiar la configuracion de plataforma.')) return;
  requestSensitiveAction('guardar configuracion de plataforma', () => {
    const platformBrandValue = elements.platformBrandInput?.value.trim();
    const platformNameValue = elements.platformNameInput?.value.trim();
    state.appSettings.platformBrand = platformBrandValue || defaultState.appSettings.platformBrand;
    state.appSettings.platformName = platformNameValue || defaultState.appSettings.platformName;
    if (elements.platformTaglineInput) state.appSettings.platformTagline = elements.platformTaglineInput.value.trim();
    state.appSettings.showPlatformBrand = elements.showPlatformBrand ? Boolean(elements.showPlatformBrand.checked) : true;
    state.appSettings.demoMode = elements.demoMode ? Boolean(elements.demoMode.checked) : state.appSettings.demoMode;
    state.appSettings.backupEnabled = elements.backupEnabled ? Boolean(elements.backupEnabled.checked) : state.appSettings.backupEnabled;
    state.appSettings.backupIntervalHours = Math.max(1, Math.round(safeNumber(elements.backupInterval?.value || defaultState.appSettings.backupIntervalHours)));
    state.appSettings.autoLockMinutes = Math.max(0, Math.round(safeNumber(elements.autoLockMinutes?.value ?? defaultState.appSettings.autoLockMinutes)));
    state.appSettings.offlineMode = elements.offlineMode ? Boolean(elements.offlineMode.checked) : state.appSettings.offlineMode;
    state.appSettings.cloud.baseUrl = normalizeCloudBaseUrl(elements.cloudBaseUrl?.value || state.appSettings.cloud.baseUrl || defaultState.appSettings.cloud.baseUrl);
    state.appSettings.cloud.email = String(elements.cloudEmail?.value || state.appSettings.cloud.email || '').trim().toLowerCase();
    addLog('Plataforma actualizada', state.appSettings.platformName);
    persist();
    render();
  });
}

function optimizeLogoFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !String(file.type || '').startsWith('image/')) {
      reject(new Error('Archivo de imagen no valido.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = reader.result;
      if (file.type === 'image/svg+xml' || file.size <= 900000) {
        resolve(rawDataUrl);
        return;
      }

      const image = new Image();
      image.onload = () => {
        const maxSide = 360;
        const scale = Math.min(1, maxSide / Math.max(image.width || 1, image.height || 1));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (!context) {
          resolve(rawDataUrl);
          return;
        }
        context.clearRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        let dataUrl = canvas.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', file.type === 'image/png' ? undefined : 0.86);
        if (dataUrl.length > 420000) dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        resolve(dataUrl || rawDataUrl);
      };
      image.onerror = () => resolve(rawDataUrl);
      image.src = rawDataUrl;
    };
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.readAsDataURL(file);
  });
}

async function handleLogoUpload(event) {
  if (!requireCapability('manage.settings', 'Solo el dueno o programador pueden cambiar el logo.')) {
    if (event?.target) event.target.value = '';
    return;
  }
  const file = event?.target?.files?.[0];
  if (!file) return;

  try {
    state.settings.logoDataUrl = await optimizeLogoFile(file);
    addLog('Logo actualizado', file.name);
    persist();
    renderBranding();
  } catch (error) {
    console.error(error);
    alert('No se pudo cargar ese logo. Prueba con una imagen mas pequena o en PNG/JPG.');
  } finally {
    if (event?.target) event.target.value = '';
  }
}

function toggleLogo(imageEl, fallbackEl, logo) {
  if (!imageEl || !fallbackEl) return;

  const showFallback = () => {
    imageEl.hidden = true;
    imageEl.removeAttribute('src');
    fallbackEl.hidden = false;
    fallbackEl.textContent = getInitial(state.settings.businessName || state.appSettings?.platformName || 'O');
  };

  imageEl.onerror = showFallback;
  imageEl.onload = () => {
    imageEl.hidden = false;
    fallbackEl.hidden = true;
  };

  if (logo && String(logo).trim()) {
    imageEl.src = logo;
    imageEl.hidden = false;
    fallbackEl.hidden = true;
    return;
  }

  showFallback();
}

function addTenantFromInput() {
  if (!requireCapability('manage.tenants', 'Solo el programador del POS puede crear empresas del SaaS.')) return;
  if (!elements.tenantNameInput) return;
  const name = elements.tenantNameInput.value.trim();
  if (!name) return;
  if (name.length < 2) {
    alert('El nombre de la empresa es demasiado corto.');
    return;
  }
  if (Object.values(state.tenants || {}).some((tenant) => String(tenant?.name || '').trim().toLowerCase() === name.toLowerCase())) {
    alert('Ya existe una empresa con ese nombre.');
    return;
  }
  if (isCloudConnected()) {
    openCreateCloudTenantWizard(name);
    return;
  }
  requestSensitiveAction(`crear la empresa ${name}`, () => {
    syncActiveTenantData();

    const tenant = buildTenant(name);
    const branch = buildBranch('Sucursal principal');
    tenant.branches.push(branch);
    state.tenants[tenant.id] = tenant;
    state.activeTenantId = tenant.id;
    state.activeBranchId = branch.id;

    const storeKey = getStoreKey(tenant.id, branch.id);
    state.stores[storeKey] = createEmptyStore({
      businessName: name,
      businessType: state.settings.businessType,
      restaurantTables: deepClone(getRestaurantTables())
    });
    syncGlobalProgramadorUsers();
    applyStoreToState(state.stores[storeKey]);
    ensureBaseRecords();

    elements.tenantNameInput.value = '';
    addLog('Empresa creada', name);
    persist();
    render();
  });
}

function addBranchFromInput() {
  if (!requireCapability('manage.tenants', 'Solo el programador del POS puede crear sucursales del SaaS.')) return;
  if (!elements.branchNameInput) return;
  const tenant = getActiveTenant();
  if (!tenant) return;
  const name = elements.branchNameInput.value.trim();
  if (!name) return;
  if (name.length < 2) {
    alert('El nombre de la sucursal es demasiado corto.');
    return;
  }
  if ((tenant.branches || []).some((branch) => String(branch?.name || '').trim().toLowerCase() === name.toLowerCase())) {
    alert('Ya existe una sucursal con ese nombre en la empresa activa.');
    return;
  }
  if (isCloudConnected()) {
    requestSensitiveAction(`crear la sucursal ${name} en cloud`, async () => {
      try {
        const created = await cloudRequest(`/api/tenants/${encodeURIComponent(tenant.id)}/branches`, {
          method: 'POST',
          body: JSON.stringify({ name })
        });
        const me = await cloudRequest('/api/auth/me');
        applyCloudDirectory(me);
        await loadCloudBranchState({
          tenantId: tenant.id,
          branchId: created.branch?.id,
          preserveLocalIfEmpty: true,
          preferredUserId: state.settings.activeUserId
        });
        elements.branchNameInput.value = '';
        addLog('Sucursal cloud creada', `${tenant.name} · ${name}`);
        persist({ skipCloud: true });
        render();
      } catch (error) {
        state.appSettings.cloud.lastError = error.message || 'No se pudo crear la sucursal cloud.';
        persist({ skipCloud: true });
        renderCloudConnectionStatus();
        alert(state.appSettings.cloud.lastError);
      }
    });
    return;
  }
  requestSensitiveAction(`crear la sucursal ${name}`, () => {
    syncActiveTenantData();

    const branch = buildBranch(name);
    tenant.branches.push(branch);
    state.activeBranchId = branch.id;

    const storeKey = getStoreKey(tenant.id, branch.id);
    state.stores[storeKey] = createEmptyStore({
      businessName: state.settings.businessName || tenant.name,
      businessType: state.settings.businessType,
      restaurantTables: deepClone(getRestaurantTables())
    });
    syncGlobalProgramadorUsers();
    syncTenantOwnerUsers(tenant.id);
    applyStoreToState(state.stores[storeKey]);
    ensureBaseRecords();

    elements.branchNameInput.value = '';
    addLog('Sucursal creada', `${tenant.name} · ${name}`);
    persist();
    render();
  });
}

function resetCatalogFromTemplate() {
  if (!requireCapability('manage.templates', 'Solo el programador del POS puede cargar plantillas del rubro.')) return;
  const normalizedType = normalizeBusinessType(state.settings.businessType);
  const hasTemplate = Boolean(templates[normalizedType]);
  const fallbackType = hasTemplate ? normalizedType : 'mini-market';
  const label = getBusinessTypeLabel(state.settings.businessType);
  const fallbackLabel = getBusinessTypeLabel(fallbackType);
  const message = hasTemplate
    ? `Se reemplazara el catalogo actual por la plantilla de ${label}.`
    : `No hay plantilla para ${label}. Se cargara la plantilla base ${fallbackLabel}.`;
  requestActionConfirmation({
    title: 'Cargar plantilla del rubro',
    eyebrow: 'Catalogo base',
    message,
    confirmLabel: 'Continuar',
    onConfirm: () => {
      requestSensitiveAction(`cargar la plantilla de ${hasTemplate ? label : fallbackLabel}`, () => {
        state.products = cloneTemplateProducts(fallbackType);
        state.cart = [];
        addLog('Plantilla cargada', hasTemplate ? normalizedType : fallbackType);
        persist();
        render();
      });
      return true;
    }
  });
}

function renderCart() {
  const totals = getCartTotals();
  const restaurantMode = isRestaurantBusiness();
  const meseroMode = isMeseroOrderMode();

  elements.cartList.innerHTML = state.cart.length
    ? state.cart.map((item) => {
        const lineGross = item.price * item.quantity;
        const lineDiscount = clamp(item.lineDiscount, 0, lineGross);
        const lineTotal = lineGross - lineDiscount;
        return `
          <div class="cart-row">
            <div class="cart-main">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <div class="muted">${escapeHtml(item.barcode || 'Sin barcode')} · ${escapeHtml(item.unit || 'unidad')}</div>
              </div>
              <div class="cart-total">
                <strong>${formatCurrency(lineTotal)}</strong>
                <button class="small-btn danger" onclick="omegaPos.removeCartItem('${item.productId}')">Eliminar</button>
              </div>
            </div>
            <div class="cart-meta">
              <div>
                <strong>${formatCurrency(item.price)}</strong>
                <div class="muted">Precio</div>
              </div>
              <div class="cart-tools">
                <button class="small-btn" onclick="omegaPos.decrementCartItem('${item.productId}')">-</button>
                <input class="small-input" type="number" min="1" step="1" value="${item.quantity}" onchange="omegaPos.setCartQuantity('${item.productId}', this.value)" />
                <button class="small-btn" onclick="omegaPos.incrementCartItem('${item.productId}')">+</button>
              </div>
              <div>
                <input class="small-input" type="number" min="0" step="0.01" value="${lineDiscount.toFixed(2)}" onchange="omegaPos.setLineDiscount('${item.productId}', this.value)" />
                <div class="muted">Desc C$</div>
              </div>
            </div>
          </div>
        `;
      }).join('')
    : emptyState(restaurantMode ? 'Agrega productos para preparar un pedido o una cuenta.' : 'Agrega productos para iniciar una venta.');

  elements.cartSubtotal.textContent = formatCurrency(totals.subtotal);
  elements.cartLineDiscount.textContent = formatCurrency(totals.lineDiscountTotal);
  elements.cartDiscount.textContent = formatCurrency(totals.discountAmount);
  elements.cartTax.textContent = formatCurrency(totals.taxAmount);
  elements.cartTotal.textContent = formatCurrency(totals.total);

  const saleMode = elements.saleMode.value;
  const paymentMethod = elements.paymentMethod.value;
  const isCashSale = saleMode === 'contado' && paymentMethod === 'efectivo';
  const isMixedSale = saleMode === 'contado' && paymentMethod === 'mixto';

  if (elements.mixedMethod) elements.mixedMethod.classList.toggle('hidden', !isMixedSale);
  if (elements.mixedAmount) elements.mixedAmount.classList.toggle('hidden', !isMixedSale);
  if (elements.mixedMethod) elements.mixedMethod.disabled = !isMixedSale;
  if (elements.mixedAmount) elements.mixedAmount.disabled = !isMixedSale;

  const canReceiveCash = isCashSale || isMixedSale;
  elements.cashReceived.disabled = !canReceiveCash;
  if (!canReceiveCash) elements.cashReceived.value = '';
  if (!isMixedSale && elements.mixedAmount) elements.mixedAmount.value = '';

  const cashReceived = safeNumber(elements.cashReceived.value);
  if (isMixedSale) {
    const mixedAmount = safeNumber(elements.mixedAmount?.value);
    const clampedMixed = clamp(mixedAmount, 0, totals.total);
    const requiredCash = Math.max(0, totals.total - clampedMixed);
    const changeDue = Math.max(0, cashReceived - requiredCash);
    elements.changeDue.value = `Cambio: ${formatCurrency(changeDue)}`;
  } else {
    const changeDue = isCashSale ? Math.max(0, cashReceived - totals.total) : 0;
    elements.changeDue.value = `Cambio: ${formatCurrency(changeDue)}`;
  }

  if (meseroMode) {
    elements.saleMode.value = 'contado';
    elements.paymentMethod.value = 'efectivo';
    if (elements.mixedMethod) elements.mixedMethod.value = 'tarjeta';
    if (elements.mixedAmount) elements.mixedAmount.value = '';
    elements.cashReceived.value = '';
    setDisabled(elements.cashReceived, true);
    if (elements.mixedMethod) setDisabled(elements.mixedMethod, true);
    if (elements.mixedAmount) setDisabled(elements.mixedAmount, true);
    elements.changeDue.value = `Cambio: ${formatCurrency(0)}`;
  }

  setDisabled(elements.discountType, Boolean(elements.discountType?.disabled));
  setDisabled(elements.discountValue, Boolean(elements.discountValue?.disabled));
  setDisabled(elements.cashReceived, Boolean(elements.cashReceived?.disabled));

  const holds = [...state.holds].sort(sortByDateDesc('createdAt'));
  elements.holdsList.innerHTML = holds.length
    ? holds.map((hold) => {
        const ageHours = Math.floor((Date.now() - new Date(hold.createdAt).getTime()) / 3600000);
        const badgeClass = ageHours >= 3 ? 'danger' : 'soft';
        const holdMeta = [
          hold.tableNumber ? `Mesa ${hold.tableNumber}` : '',
          hold.sellerName || '',
          `${hold.items.length} producto(s)`
        ].filter(Boolean).join(' · ');
        const canOpen = canAccessHold(hold);
        const openLabel = restaurantMode ? 'Abrir pedido' : 'Cargar';
        const deleteLabel = restaurantMode ? 'Cancelar' : 'Eliminar';
        return `
          <div class="hold-row">
            <div>
              <strong>${escapeHtml(hold.number)}</strong>
              <div class="muted">${formatDateTime(hold.createdAt)}${holdMeta ? ` · ${escapeHtml(holdMeta)}` : ''}</div>
              <div class="muted">${escapeHtml(hold.preview)}</div>
            </div>
            <span class="badge ${badgeClass}">${formatCurrency(hold.total)}</span>
            <button class="small-btn soft" onclick="omegaPos.loadHold('${hold.id}')" ${canOpen ? '' : 'disabled'}>${openLabel}</button>
            <button class="small-btn danger" onclick="omegaPos.deleteHold('${hold.id}')" ${canOpen ? '' : 'disabled'}>${deleteLabel}</button>
          </div>
        `;
      }).join('')
    : emptyState(restaurantMode ? 'No hay pedidos en espera.' : 'No hay ventas en espera.');

  renderRestaurantUiState();
}

function saveCurrentHold() {
  if (!requireCapability('apply.hold', 'Tu rol no puede guardar ventas en HOLD.')) return;
  if (!state.cart.length) {
    alert('No hay productos en el carrito para guardar.');
    return;
  }

  const totals = getCartTotals();
  const activeUser = getActiveUser();
  const restaurantMode = isRestaurantBusiness();
  const meseroMode = isMeseroOrderMode(activeUser);
  const tableNumber = restaurantMode ? elements.tableNumber.value.trim() : '';

  if (meseroMode && !tableNumber) {
    alert('Selecciona o escribe la mesa antes de enviar el pedido.');
    return;
  }

  const sellerId = meseroMode ? activeUser.id : (elements.sellerSelect.value || activeUser.id);
  const seller = getUserById(sellerId) || activeUser;
  const holdNumber = formatDocumentNumber('HOLD', nextCounter('hold'));
  const hold = {
    id: uid('hold'),
    number: holdNumber,
    createdAt: new Date().toISOString(),
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    customerId: elements.customerSelect.value,
    sellerId: seller.id,
    sellerName: seller.name,
    sellerRole: seller.role,
    tableNumber,
    saleMode: meseroMode ? 'contado' : elements.saleMode.value,
    paymentMethod: meseroMode ? 'efectivo' : elements.paymentMethod.value,
    mixedMethod: meseroMode ? '' : (elements.mixedMethod ? elements.mixedMethod.value : ''),
    mixedAmount: meseroMode ? 0 : safeNumber(elements.mixedAmount ? elements.mixedAmount.value : 0),
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    cashReceived: meseroMode ? 0 : safeNumber(elements.cashReceived.value),
    note: elements.customerName.value.trim(),
    total: totals.total,
    preview: state.cart.map((item) => `${item.name} x${item.quantity}`).slice(0, 3).join(', '),
    items: deepClone(state.cart)
  };

  state.holds.push(hold);
  queueSyncEvent(restaurantMode ? 'pedido_hold' : 'hold', {
    id: hold.id,
    number: hold.number,
    tableNumber: hold.tableNumber,
    sellerName: hold.sellerName,
    total: hold.total
  });
  addLog(restaurantMode ? (meseroMode ? 'Pedido enviado a caja' : 'Pedido guardado') : 'Venta enviada a HOLD', hold.number);
  clearCart(true);
  persist();
  render();
}

function loadHold(holdId) {
  const hold = state.holds.find((entry) => entry.id === holdId);
  if (!hold) return;
  if (!canAccessHold(hold)) {
    alert('No puedes abrir ese pedido o HOLD.');
    return;
  }
  const executeLoadHold = () => {
    state.cart = deepClone(hold.items);
    state.holds = state.holds.filter((entry) => entry.id !== holdId);
    render();
    elements.customerSelect.value = state.customers.some((customer) => customer.id === hold.customerId) ? hold.customerId : 'walkin';
    elements.sellerSelect.value = resolveSellerSelection(hold.sellerId);
    elements.saleMode.value = hold.saleMode || 'contado';
    elements.paymentMethod.value = hold.paymentMethod || 'efectivo';
    if (elements.mixedMethod) elements.mixedMethod.value = hold.mixedMethod || 'tarjeta';
    if (elements.mixedAmount) elements.mixedAmount.value = hold.mixedAmount || '';
    elements.discountType.value = hold.discountType || 'amount';
    elements.discountValue.value = hold.discountValue || '';
    elements.cashReceived.value = hold.cashReceived || '';
    elements.customerName.value = hold.note || '';
    if (elements.tableNumber) elements.tableNumber.value = hold.tableNumber || '';
    addLog(isRestaurantBusiness() ? 'Pedido recuperado' : 'HOLD recuperado', hold.number);
    switchView('ventas');
    persist();
    renderCart();
  };

  if (state.cart.length) {
    requestActionConfirmation({
      title: 'Reemplazar venta en curso',
      eyebrow: 'Ventas en espera',
      message: 'Hay una venta en curso. Se reemplazara por el pedido o HOLD seleccionado.',
      confirmLabel: 'Reemplazar',
      onConfirm: () => {
        executeLoadHold();
        return true;
      }
    });
    return;
  }

  executeLoadHold();
}

function deleteHold(holdId) {
  const hold = state.holds.find((entry) => entry.id === holdId);
  if (!hold) return;
  if (!canAccessHold(hold)) {
    alert('No puedes cancelar ese pedido o HOLD.');
    return;
  }
  const label = hold.tableNumber ? `${hold.number} · Mesa ${hold.tableNumber}` : hold.number;
  requestActionConfirmation({
    title: isRestaurantBusiness() ? 'Cancelar pedido' : 'Eliminar HOLD',
    eyebrow: 'Ventas en espera',
    message: `Se eliminara ${label}.`,
    confirmLabel: isRestaurantBusiness() ? 'Cancelar pedido' : 'Eliminar',
    onConfirm: () => {
      state.holds = state.holds.filter((entry) => entry.id !== holdId);
      addLog(isRestaurantBusiness() ? 'Pedido cancelado' : 'HOLD eliminado', hold.number);
      persist();
      renderCart();
      return true;
    }
  });
}

function checkout() {
  if (!requireCapability('sell', 'Tu rol no puede cobrar ventas.')) return;
  if (isMeseroOrderMode()) {
    alert('Los meseros envian pedidos a HOLD. El cobro final se realiza desde caja.');
    return;
  }
  if (!state.cart.length) {
    alert('Agrega productos antes de cobrar.');
    return;
  }

  const totals = getCartTotals();
  const operator = getActiveUser();
  const customer = getCustomerById(elements.customerSelect.value) || defaultCustomer();
  const seller = getUserById(elements.sellerSelect.value) || operator;
  const saleMode = elements.saleMode.value;
  const rawPaymentMethod = elements.paymentMethod.value;
  const paymentMethod = saleMode === 'credito' ? 'credito' : rawPaymentMethod;
  const mixedMethod = elements.mixedMethod ? elements.mixedMethod.value : 'tarjeta';
  const mixedAmount = safeNumber(elements.mixedAmount ? elements.mixedAmount.value : 0);
  const note = elements.customerName.value.trim();
  const tableNumber = isRestaurantBusiness() ? elements.tableNumber.value.trim() : '';
  const openShiftRecord = getOpenShift();
  const activeTenant = getActiveTenant();
  const activeBranch = getActiveBranch();

  if (saleMode === 'credito' && !requireCapability('apply.credit', 'Tu rol no puede registrar ventas al credito.')) return;

  if (saleMode === 'credito') {
    if (customer.id === 'walkin') {
      alert('Para vender al credito debes seleccionar un cliente registrado.');
      return;
    }
    const availableCredit = Math.max(0, safeNumber(customer.creditLimit) - safeNumber(customer.balance));
    if (totals.total > availableCredit) {
      alert(`Credito insuficiente. Disponible para ${customer.name}: ${formatCurrency(availableCredit)}`);
      return;
    }
  }

  if (saleMode === 'contado' && (paymentMethod === 'efectivo' || paymentMethod === 'mixto') && !openShiftRecord) {
    alert('Abre un turno antes de registrar ventas en efectivo.');
    return;
  }

  let cashReceived = 0;
  let changeAmount = 0;
  let finalMixedAmount = 0;
  let finalMixedMethod = '';
  if (saleMode === 'contado' && paymentMethod === 'efectivo') {
    cashReceived = safeNumber(elements.cashReceived.value);
    if (cashReceived < totals.total) {
      alert('El efectivo recibido no cubre el total de la venta.');
      return;
    }
    changeAmount = cashReceived - totals.total;
  }
  if (saleMode === 'contado' && paymentMethod === 'mixto') {
    finalMixedAmount = mixedAmount;
    finalMixedMethod = mixedMethod;
    if (finalMixedAmount <= 0) {
      alert('Ingresa el monto en tarjeta o transferencia para el pago mixto.');
      return;
    }
    if (finalMixedAmount > totals.total) {
      alert('El monto mixto no puede ser mayor al total.');
      return;
    }
    const requiredCash = Math.max(0, totals.total - finalMixedAmount);
    cashReceived = safeNumber(elements.cashReceived.value);
    if (cashReceived < requiredCash) {
      alert('El efectivo recibido no cubre el total restante.');
      return;
    }
    changeAmount = cashReceived - requiredCash;
  }

  for (const item of state.cart) {
    const product = getProductById(item.productId);
    if (!product) {
      alert(`El producto ${item.name} ya no existe en inventario.`);
      return;
    }
    if (item.quantity > product.stock) {
      alert(`Stock insuficiente para ${product.name}.`);
      return;
    }
  }

  const saleNumber = formatDocumentNumber('VENTA', nextCounter('sale'));
  const businessSnapshot = {
    businessName: state.settings.businessName,
    address: state.settings.address,
    phone: state.settings.phone,
    receiptFooter: state.settings.receiptFooter,
    taxRate: safeNumber(state.settings.taxRate),
    accentColor: normalizeColor(state.settings.accentColor),
    logoDataUrl: state.settings.logoDataUrl || '',
    currencyCode: state.settings.currencyCode,
    currencyLocale: state.settings.currencyLocale,
    businessType: state.settings.businessType,
    tenantName: activeTenant?.name || '',
    branchName: activeBranch?.name || '',
    fiscalEnabled: Boolean(state.settings.fiscalEnabled),
    fiscalCountry: state.settings.fiscalCountry || '',
    fiscalId: state.settings.fiscalId || '',
    fiscalSeries: state.settings.fiscalSeries || '',
    fiscalResolution: state.settings.fiscalResolution || '',
    fiscalNote: state.settings.fiscalNote || '',
    platformName: state.appSettings?.platformName || ''
  };

  const items = state.cart.map((item) => {
    const lineGross = item.price * item.quantity;
    const lineDiscount = clamp(item.lineDiscount, 0, lineGross);
    const lineTotal = lineGross - lineDiscount;
    const product = getProductById(item.productId);
    return {
      productId: item.productId,
      name: item.name,
      category: item.category || product?.category || 'General',
      barcode: item.barcode,
      quantity: item.quantity,
      price: item.price,
      cost: item.cost,
      lineDiscount,
      subtotal: lineTotal,
      unit: item.unit || 'unidad'
    };
  });

  items.forEach((line) => {
    const product = getProductById(line.productId);
    product.stock = Math.max(0, product.stock - line.quantity);
    addStockMovement({ productId: product.id, productName: product.name, type: 'venta', quantity: -line.quantity, userName: seller.name, reference: saleNumber, note: `Venta ${saleNumber}` });
  });

  const pointsEarned = Math.floor(totals.total / 100);
  if (customer.id !== 'walkin') {
    customer.points = safeNumber(customer.points) + pointsEarned;
    if (saleMode === 'credito') customer.balance = safeNumber(customer.balance) + totals.total;
  }

  const sale = {
    id: uid('sale'),
    number: saleNumber,
    createdAt: new Date().toISOString(),
    tenantId: state.activeTenantId,
    branchId: state.activeBranchId,
    customerId: customer.id,
    customerName: customer.id === 'walkin' && note ? note : customer.name,
    sellerId: seller.id,
    sellerName: seller.name,
    processedById: operator.id,
    processedByName: operator.name,
    tableNumber,
    saleMode,
    paymentMethod,
    cashReceived,
    changeAmount,
    mixedMethod: finalMixedMethod,
    mixedAmount: finalMixedAmount,
    note,
    items,
    subtotal: totals.subtotal,
    lineDiscountAmount: totals.lineDiscountTotal,
    discountType: elements.discountType.value,
    discountValue: safeNumber(elements.discountValue.value),
    discountAmount: totals.discountAmount,
    taxRate: safeNumber(state.settings.taxRate),
    taxAmount: totals.taxAmount,
    total: totals.total,
    totalCost: totals.totalCost,
    profit: totals.profit,
    pointsEarned,
    shiftId: openShiftRecord ? openShiftRecord.id : '',
    shiftNumber: openShiftRecord ? openShiftRecord.number : '',
    status: 'completed',
    businessSnapshot
  };

  state.sales.push(sale);
  state.settings.lastTicketSaleId = sale.id;
  queueSyncEvent('venta', { id: sale.id, number: sale.number, total: sale.total, tableNumber: sale.tableNumber });
  const cashIn = getCashInFromSale(sale);
  if (cashIn > 0 && openShiftRecord) {
    const movementNote = paymentMethod === 'mixto' ? `Cobro mixto ${sale.number}` : `Cobro en efectivo ${sale.number}`;
    addCashMovement({ type: 'venta_efectivo', amount: cashIn, direction: 'in', reference: sale.number, note: movementNote, shiftId: openShiftRecord.id, userName: operator.name });
  }
  addLog(isRestaurantBusiness() && sale.tableNumber ? 'Cuenta cobrada' : 'Venta registrada', `${sale.number} · ${formatCurrency(sale.total)}`);
  clearCart(true);
  persist();
  render();
  openAppDialog({
    title: isRestaurantBusiness() && sale.tableNumber ? 'Mesa cobrada' : 'Venta registrada',
    eyebrow: 'Operacion completada',
    html: `
      <div class="dialog-detail-grid">
        <div class="dialog-detail-card"><span>Documento</span><strong>${escapeHtml(sale.number)}</strong></div>
        <div class="dialog-detail-card"><span>Total</span><strong>${escapeHtml(formatCurrency(sale.total))}</strong></div>
        <div class="dialog-detail-card"><span>Cliente</span><strong>${escapeHtml(sale.customerName || 'Consumidor final')}</strong></div>
        <div class="dialog-detail-card"><span>Vendedor</span><strong>${escapeHtml(sale.sellerName || operator.name)}</strong></div>
      </div>
      <div class="permission-note">La venta ya quedo guardada. Puedes seguir vendiendo o imprimir el ticket ahora.</div>
    `,
    confirmLabel: 'Imprimir ticket',
    cancelLabel: 'Seguir vendiendo',
    showCancel: true,
    onConfirm: () => {
      printSaleTicket(sale.id);
      return true;
    }
  });
}

function showSaleDetail(saleId) {
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale) return;
  const isMixed = sale.paymentMethod === 'mixto';
  const mixedLabel = sale.mixedMethod === 'transferencia' ? 'Transferencia' : 'Tarjeta';
  const paymentLabel = isMixed ? `Mixto (${mixedLabel})` : sale.paymentMethod;
  const paymentSummary = isMixed
    ? `Efectivo ${formatCurrency(sale.cashReceived || 0)} · ${mixedLabel} ${formatCurrency(sale.mixedAmount || 0)}`
    : `Recibido ${formatCurrency(sale.cashReceived || 0)}`;
  const extraSummary = [
    sale.saleMode === 'contado' && (sale.paymentMethod === 'efectivo' || sale.paymentMethod === 'mixto') ? `Cambio ${formatCurrency(sale.changeAmount || 0)}` : '',
    sale.note ? `Nota ${sale.note}` : ''
  ].filter(Boolean).join(' · ');

  showInfoDialog('Detalle de venta', `
    <div class="dialog-detail-grid">
      <div class="dialog-detail-card"><span>Venta</span><strong>${escapeHtml(sale.number)}</strong></div>
      <div class="dialog-detail-card"><span>Fecha</span><strong>${escapeHtml(formatDateTime(sale.createdAt))}</strong></div>
      <div class="dialog-detail-card"><span>Cliente</span><strong>${escapeHtml(sale.customerName)}</strong></div>
      <div class="dialog-detail-card"><span>Vendedor</span><strong>${escapeHtml(sale.sellerName)}</strong></div>
      <div class="dialog-detail-card"><span>Modo</span><strong>${escapeHtml(sale.saleMode)}</strong></div>
      <div class="dialog-detail-card"><span>Pago</span><strong>${escapeHtml(paymentLabel)}</strong></div>
      <div class="dialog-detail-card"><span>Total</span><strong>${escapeHtml(formatCurrency(sale.total))}</strong></div>
      ${sale.tableNumber ? `<div class="dialog-detail-card"><span>Mesa</span><strong>${escapeHtml(sale.tableNumber)}</strong></div>` : ''}
      ${sale.processedByName && sale.processedByName !== sale.sellerName ? `<div class="dialog-detail-card"><span>Caja</span><strong>${escapeHtml(sale.processedByName)}</strong></div>` : ''}
    </div>
    <div class="permission-note">
      ${escapeHtml(paymentSummary)}${extraSummary ? `<br />${escapeHtml(extraSummary)}` : ''}
    </div>
    <div class="stack">
      ${sale.items.map((item) => `
        <div class="summary-row">
          <span>${escapeHtml(`${item.quantity} x ${item.name}`)}</span>
          <strong>${escapeHtml(formatCurrency(item.subtotal))}</strong>
        </div>
      `).join('')}
    </div>
  `, 'Ventas');
}

function printSaleTicket(saleId) {
  const sale = state.sales.find((entry) => entry.id === saleId);
  if (!sale) return;
  const business = sale.businessSnapshot || state.settings;
  const formatTicketCurrency = (value) => formatCurrencyWith(value, business.currencyLocale || state.settings.currencyLocale, business.currencyCode || state.settings.currencyCode);
  const logo = business.logoDataUrl || state.settings.logoDataUrl;
  const logoHtml = logo ? `<div class="ticket-logo"><img src="${logo}" alt="Logo" /></div>` : '';
  const isMixed = sale.paymentMethod === 'mixto';
  const mixedLabel = sale.mixedMethod === 'transferencia' ? 'Transferencia' : 'Tarjeta';
  const qrPayload = [
    `Ticket:${sale.number}`,
    `Fecha:${sale.createdAt}`,
    `Total:${Number(sale.total || 0).toFixed(2)}`,
    `Cliente:${sale.customerName || 'Consumidor final'}`
  ].join('|');
  const qrHtml = buildTicketQrMarkup(qrPayload, `QR ${sale.number}`);
  const fiscalBlock = business.fiscalEnabled ? `
    <hr />
    <p><strong>Fiscal ${escapeHtml(business.fiscalCountry || '')}</strong></p>
    ${business.fiscalId ? `<p>ID fiscal: <strong>${escapeHtml(business.fiscalId)}</strong></p>` : ''}
    ${business.fiscalSeries ? `<p>Serie: <strong>${escapeHtml(business.fiscalSeries)}</strong></p>` : ''}
    ${business.fiscalResolution ? `<p>Resolucion: <strong>${escapeHtml(business.fiscalResolution)}</strong></p>` : ''}
    ${business.fiscalNote ? `<p>${escapeHtml(business.fiscalNote)}</p>` : ''}
  ` : '';
  const paymentDetails = isMixed
    ? `
      <p>Pago: <strong>Mixto</strong></p>
      <p>Efectivo: <strong>${formatTicketCurrency(sale.cashReceived || 0)}</strong></p>
      <p>${mixedLabel}: <strong>${formatTicketCurrency(sale.mixedAmount || 0)}</strong></p>
    `
    : `
      <p>Pago: <strong>${escapeHtml(sale.paymentMethod)}</strong></p>
      <p>Recibido: <strong>${formatTicketCurrency(sale.cashReceived || 0)}</strong></p>
    `;
  const lineItems = sale.items.map((item) => `
    <tr>
      <td>${escapeHtml(item.name)}</td>
      <td>${item.quantity}</td>
      <td>${formatTicketCurrency(item.price)}</td>
      <td>${formatTicketCurrency(item.subtotal)}</td>
    </tr>
  `).join('');

  openPrintWindow(`Ticket ${sale.number}`, `
    <div class="ticket-header">
      ${logoHtml}
      <p class="ticket-eyebrow">Ticket comercial</p>
      <h1>${escapeHtml(business.businessName || state.settings.businessName)}</h1>
      <div class="ticket-meta">
        <p>${escapeHtml(business.address || '')}</p>
        <p>${escapeHtml(business.phone || '')}</p>
        ${business.branchName ? `<p><strong>Sucursal:</strong> ${escapeHtml(business.branchName)}</p>` : ''}
        ${business.tenantName ? `<p><strong>Empresa:</strong> ${escapeHtml(business.tenantName)}</p>` : ''}
      </div>
    </div>
    <div class="ticket-section">
      <div class="ticket-grid">
        <div class="ticket-card"><span>Venta</span><strong>${escapeHtml(sale.number)}</strong></div>
        <div class="ticket-card"><span>Fecha</span><strong>${formatDateTime(sale.createdAt)}</strong></div>
        <div class="ticket-card"><span>Cliente</span><strong>${escapeHtml(sale.customerName || 'Consumidor final')}</strong></div>
        <div class="ticket-card"><span>Vendedor</span><strong>${escapeHtml(sale.sellerName || 'Sin vendedor')}</strong></div>
        ${sale.tableNumber ? `<div class="ticket-card"><span>Mesa</span><strong>${escapeHtml(sale.tableNumber)}</strong></div>` : ''}
        ${sale.processedByName && sale.processedByName !== sale.sellerName ? `<div class="ticket-card"><span>Caja</span><strong>${escapeHtml(sale.processedByName)}</strong></div>` : ''}
      </div>
    </div>
    <div class="ticket-section">
      <table>
        <thead><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead>
        <tbody>${lineItems}</tbody>
      </table>
    </div>
    <div class="ticket-section">
      <div class="ticket-summary-grid">
        <div class="summary-row"><span>Subtotal</span><strong>${formatTicketCurrency(sale.subtotal)}</strong></div>
        <div class="summary-row"><span>Desc. lineas</span><strong>${formatTicketCurrency(sale.lineDiscountAmount)}</strong></div>
        <div class="summary-row"><span>Desc. general</span><strong>${formatTicketCurrency(sale.discountAmount)}</strong></div>
        <div class="summary-row"><span>IVA</span><strong>${formatTicketCurrency(sale.taxAmount)}</strong></div>
        <div class="summary-row total"><span>Total</span><strong>${formatTicketCurrency(sale.total)}</strong></div>
      </div>
    </div>
    <div class="ticket-section">
      <div class="ticket-note">
        ${paymentDetails}
        <p>Cambio: <strong>${formatTicketCurrency(sale.changeAmount || 0)}</strong></p>
        ${sale.note ? `<p>Nota: <strong>${escapeHtml(sale.note)}</strong></p>` : ''}
      </div>
    </div>
    <div class="ticket-section">
      ${qrHtml}
      ${fiscalBlock ? `<div class="ticket-fiscal">${fiscalBlock.replace('<hr />', '')}</div>` : ''}
      <div class="ticket-footer">${escapeHtml(business.receiptFooter || state.settings.receiptFooter)}</div>
    </div>
  `, business.accentColor || state.settings.accentColor);
}

function applyRoleUi() {
  const user = getActiveUser();
  const ui = getEnhancementElements();
  const sidebarUserSwitch = document.getElementById('sidebar-user-switch');
  const restaurantMode = isRestaurantBusiness();
  const meseroMode = isMeseroOrderMode(user);
  const canManageSettings = hasCapability('manage.settings');
  const canManagePlatform = hasCapability('manage.platform');
  const canManageTenants = hasCapability('manage.tenants');
  const canSwitchBranches = hasCapability('switch.branches') || canManageTenants;
  const canManageTemplates = hasCapability('manage.templates');
  const canManageBusinessType = hasCapability('manage.business.type');
  const businessTypeField = elements.businessType?.closest('label');
  const customBusinessTypeField = elements.businessTypeCustom?.closest('label');
  const tenantSelectField = elements.tenantSelect?.closest('label');
  const tenantNameField = elements.tenantNameInput?.closest('label');
  const branchSelectField = elements.branchSelect?.closest('label');
  const branchNameField = elements.branchNameInput?.closest('label');
  const platformCard = elements.platformForm?.closest('.card');
  const tenantCard = elements.tenantSelect?.closest('.card');
  const systemHealthCard = elements.systemHealthList?.closest('.card');
  const cloudReadinessCard = elements.cloudReadinessList?.closest('.card');
  const moduleStatusCard = elements.moduleStatusList?.closest('.card');

  if (ui.sidebarActiveUser) ui.sidebarActiveUser.textContent = user.name;
  if (ui.sidebarActiveRole) ui.sidebarActiveRole.textContent = `Rol ${user.role}`;
  if (elements.heroUserTag) elements.heroUserTag.textContent = `Vendedor: ${user.name} · ${user.role}`;

  renderPermissionSummary();
  toggleNavPermissions();

  setFormState(elements.customerForm, hasCapability('manage.customers'));
  setButtonsByText(elements.customersList, ['Editar', 'Eliminar'], hasCapability('manage.customers'));
  setButtonsByText(elements.receivablesList, ['Abonar'], hasCapability('manage.receivables'));

  setFormState(elements.supplierForm, hasCapability('manage.suppliers'));
  setButtonsByText(elements.suppliersList, ['Editar', 'Eliminar'], hasCapability('manage.suppliers'));

  setFormState(elements.purchaseForm, hasCapability('manage.purchases'));
  setButtonsByText(elements.payablesList, ['Abonar'], hasCapability('manage.purchases'));

  setFormState(elements.productForm, hasCapability('manage.products'));
  setButtonsByText(elements.inventoryTable, ['Editar', 'Stock', 'Eliminar'], hasCapability('manage.products'));

  setFormState(elements.settingsForm, canManageSettings);
  setDisabled(elements.logoInput, !canManageSettings);
  setDisabled(elements.removeLogoBtn, !canManageSettings);
  setDisabled(elements.businessType, !canManageBusinessType);
  setDisabled(elements.businessTypeCustom, !canManageTemplates);
  setDisabled(elements.addBusinessTypeBtn, !canManageTemplates);
  setDisabled(elements.restaurantTables, !canManageSettings);

  setFormState(elements.platformForm, canManagePlatform);
  setFormState(elements.cloudForm, canManagePlatform);
  setDisabled(elements.tenantSelect, !canManageTenants);
  setDisabled(elements.branchSelect, !canSwitchBranches);
  setDisabled(elements.addTenantBtn, !canManageTenants);
  setDisabled(elements.addBranchBtn, !canManageTenants);
  setDisabled(elements.createBackupBtn, !canManageSettings);
  setDisabled(elements.syncNowBtn, !canManageSettings);
  setDisabled(elements.cloudRefreshBtn, !canManagePlatform);
  setDisabled(elements.cloudSaveBtn, !canManagePlatform);
  setDisabled(elements.cloudDisconnectBtn, !canManagePlatform);
  setDisabled(elements.cloudCreateTenantBtn, !canManagePlatform);

  setFormState(elements.userForm, hasCapability('manage.users'));
  setDisabled(elements.activeUserSelect, false);
  if (sidebarUserSwitch) sidebarUserSwitch.disabled = false;

  syncUserRoleOptions();
  setDisabled(elements.seedTemplateBtn, !canManageTemplates);
  setDisabled(elements.resetAppBtn, !hasCapability('manage.reset'));
  setDisabled(elements.saveHoldBtn, !hasCapability('apply.hold'));
  setDisabled(elements.checkoutBtn, !hasCapability('sell') || meseroMode);
  setDisabled(elements.discountType, !hasCapability('apply.discount'));
  setDisabled(elements.discountValue, !hasCapability('apply.discount'));
  setDisabled(elements.openShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.closeShiftBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.printClosureBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.cashInBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.cashOutBtn, !hasCapability('manage.shifts'));
  setDisabled(elements.sellerSelect, meseroMode);
  setDisabled(elements.tableNumber, !restaurantMode);

  const canUseCredit = hasCapability('apply.credit') && !meseroMode;
  [...elements.saleMode.options].forEach((option) => {
    if (option.value === 'credito') option.disabled = !canUseCredit;
  });
  if (!canUseCredit && elements.saleMode.value === 'credito') elements.saleMode.value = 'contado';

  if (meseroMode) {
    elements.sellerSelect.value = user.id;
    elements.saleMode.value = 'contado';
    elements.paymentMethod.value = 'efectivo';
    setDisabled(elements.saleMode, true);
    setDisabled(elements.paymentMethod, true);
    setDisabled(elements.cashReceived, true);
    if (elements.mixedMethod) setDisabled(elements.mixedMethod, true);
    if (elements.mixedAmount) setDisabled(elements.mixedAmount, true);
  } else {
    setDisabled(elements.saleMode, false);
    setDisabled(elements.paymentMethod, false);
  }

  setButtonsByText(elements.salesHistory, ['Devolver'], hasCapability('return.sales'));
  renderRestaurantUiState();

  setVisible(elements.seedTemplateBtn, canManageTemplates);
  setCardVisibleFromElement(systemHealthCard, canManagePlatform);
  setCardVisibleFromElement(cloudReadinessCard, canManagePlatform);
  setCardVisibleFromElement(moduleStatusCard, canManagePlatform);
  setCardVisibleFromElement(platformCard, canManagePlatform);
  setCardVisibleFromElement(tenantCard, canManageTenants || canSwitchBranches);
  setVisible(businessTypeField, canManageBusinessType);
  setVisible(customBusinessTypeField, canManageTemplates);
  setVisible(tenantSelectField, canManageTenants);
  setVisible(tenantNameField, canManageTenants);
  setVisible(branchSelectField, canSwitchBranches);
  setVisible(branchNameField, canManageTenants);
  setVisible(elements.sidebarBranchSwitchWrap, canSwitchBranches);
  setDisabled(elements.sidebarBranchSwitch, !canSwitchBranches);
}

function getSessionSecurityState() {
  if (!window.__omegaSessionSecurity) {
    window.__omegaSessionSecurity = {
      locked: false,
      reason: '',
      lockedAt: '',
      lastActivityAt: Date.now(),
      lastSensitiveAuthAt: 0,
      lastSensitiveAuthUserId: '',
      bound: false,
      intervalId: null
    };
  }
  return window.__omegaSessionSecurity;
}

function getAutoLockMinutes() {
  return Math.max(0, Math.round(safeNumber(state.appSettings?.autoLockMinutes ?? defaultState.appSettings.autoLockMinutes)));
}

function clearSensitiveAuthCache() {
  const security = getSessionSecurityState();
  security.lastSensitiveAuthAt = 0;
  security.lastSensitiveAuthUserId = '';
}

function touchSessionActivity() {
  const security = getSessionSecurityState();
  if (security.locked) return;
  security.lastActivityAt = Date.now();
}

function confirmSensitiveAction(actionLabel) {
  const security = getSessionSecurityState();
  const activeUser = getActiveUser();

  if (security.locked) {
    alert('Desbloquea la sesion antes de continuar.');
    renderSessionSecurity();
    elements.unlockPinInput?.focus();
    return false;
  }

  if (!activeUser?.pin) {
    alert('El usuario activo no tiene PIN configurado.');
    return false;
  }

  const now = Date.now();
  if (security.lastSensitiveAuthUserId === activeUser.id && (now - security.lastSensitiveAuthAt) <= 60000) {
    touchSessionActivity();
    return true;
  }

  const enteredPin = prompt(`Confirma tu PIN para ${actionLabel}:`, '');
  if (enteredPin === null) return false;
  if (enteredPin.trim() !== String(activeUser.pin).trim()) {
    alert('PIN incorrecto.');
    return false;
  }

  security.lastSensitiveAuthAt = now;
  security.lastSensitiveAuthUserId = activeUser.id;
  touchSessionActivity();
  return true;
}

function renderSessionSecurity() {
  const security = getSessionSecurityState();
  const activeUser = getActiveUser();
  const autoLockMinutes = getAutoLockMinutes();
  const lockedLabel = security.locked ? 'Bloqueada' : 'Activa';
  const detail = security.locked
    ? (security.reason === 'inactividad' ? 'Bloqueo por inactividad.' : 'Bloqueo manual.')
    : (autoLockMinutes > 0 ? `Auto-bloqueo en ${autoLockMinutes} min de inactividad.` : 'Auto-bloqueo desactivado.');

  if (elements.sessionStatus) {
    elements.sessionStatus.innerHTML = `
      <strong>Sesion ${escapeHtml(lockedLabel)}</strong>
      <div class="muted">${escapeHtml(detail)}</div>
    `;
  }

  if (elements.sessionLockUser) elements.sessionLockUser.textContent = activeUser?.name || 'Sin usuario';
  if (elements.sessionLockMessage) {
    const message = security.reason === 'inactividad'
      ? 'La sesion se bloqueo por inactividad. Ingresa el PIN del usuario activo.'
      : 'Ingresa el PIN del usuario activo para continuar.';
    elements.sessionLockMessage.textContent = message;
  }

  if (elements.sessionLockOverlay) {
    elements.sessionLockOverlay.classList.toggle('hidden', !security.locked);
    elements.sessionLockOverlay.setAttribute('aria-hidden', security.locked ? 'false' : 'true');
  }
  if (elements.lockSessionBtn) {
    elements.lockSessionBtn.disabled = security.locked;
    elements.lockSessionBtn.textContent = security.locked ? 'Sesion bloqueada' : 'Bloquear sesion';
  }
  document.body.classList.toggle('session-locked', security.locked);
}

function lockSession(reason = 'manual') {
  const security = getSessionSecurityState();
  if (security.locked) {
    renderSessionSecurity();
    return;
  }

  security.locked = true;
  security.reason = reason;
  security.lockedAt = new Date().toISOString();
  clearSensitiveAuthCache();
  renderSessionSecurity();

  if (elements.unlockPinInput) elements.unlockPinInput.value = '';
  setTimeout(() => elements.unlockPinInput?.focus(), 30);

  addLog('Sesion bloqueada', reason === 'inactividad' ? `Inactividad · ${getActiveUser().name}` : getActiveUser().name);
  persist();
}

function unlockSession() {
  const security = getSessionSecurityState();
  if (!security.locked) return;

  const activeUser = getActiveUser();
  const pin = elements.unlockPinInput?.value.trim() || '';
  if (!activeUser?.pin) {
    alert('El usuario activo no tiene PIN configurado.');
    return;
  }
  if (!pin) {
    alert('Ingresa el PIN del usuario activo.');
    elements.unlockPinInput?.focus();
    return;
  }
  if (pin !== String(activeUser.pin).trim()) {
    alert('PIN incorrecto.');
    if (elements.unlockPinInput) {
      elements.unlockPinInput.value = '';
      elements.unlockPinInput.focus();
    }
    return;
  }

  security.locked = false;
  security.reason = '';
  security.lockedAt = '';
  security.lastActivityAt = Date.now();
  security.lastSensitiveAuthAt = Date.now();
  security.lastSensitiveAuthUserId = activeUser.id;
  if (elements.unlockPinInput) elements.unlockPinInput.value = '';
  renderSessionSecurity();
  addLog('Sesion desbloqueada', activeUser.name);
  persist();
  render();
}

function checkAutoLock() {
  const security = getSessionSecurityState();
  const autoLockMinutes = getAutoLockMinutes();
  if (security.locked || autoLockMinutes <= 0) return;
  if ((Date.now() - security.lastActivityAt) >= autoLockMinutes * 60000) {
    lockSession('inactividad');
  }
}

function bindSecurityLayer() {
  const security = getSessionSecurityState();
  if (security.bound) {
    renderSessionSecurity();
    return;
  }

  ['pointerdown', 'input', 'focusin'].forEach((eventName) => {
    document.addEventListener(eventName, () => touchSessionActivity(), true);
  });

  document.addEventListener('keydown', (event) => {
    const locked = getSessionSecurityState().locked;
    const insideOverlay = Boolean(elements.sessionLockOverlay && elements.sessionLockOverlay.contains(event.target));

    if (!locked) {
      touchSessionActivity();
      return;
    }

    if (event.target === elements.unlockPinInput && event.key === 'Enter') {
      event.preventDefault();
      unlockSession();
      return;
    }

    if (insideOverlay) return;

    event.preventDefault();
    event.stopPropagation();
    elements.unlockPinInput?.focus();
  }, true);

  document.addEventListener('click', (event) => {
    const locked = getSessionSecurityState().locked;
    if (!locked) return;
    const insideOverlay = Boolean(elements.sessionLockOverlay && elements.sessionLockOverlay.contains(event.target));
    if (insideOverlay) return;
    event.preventDefault();
    event.stopPropagation();
    elements.unlockPinInput?.focus();
  }, true);

  window.addEventListener('focus', checkAutoLock);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkAutoLock();
  });

  if (elements.lockSessionBtn) elements.lockSessionBtn.addEventListener('click', () => lockSession('manual'));
  if (elements.unlockSessionBtn) elements.unlockSessionBtn.addEventListener('click', unlockSession);
  if (elements.clearUnlockPinBtn) {
    elements.clearUnlockPinBtn.addEventListener('click', () => {
      if (elements.unlockPinInput) {
        elements.unlockPinInput.value = '';
        elements.unlockPinInput.focus();
      }
    });
  }

  security.intervalId = window.setInterval(checkAutoLock, 30000);
  security.bound = true;
  renderSessionSecurity();
}

function restoreBackup(backupId) {
  if (!requireCapability('manage.settings', 'Solo el dueno o programador pueden restaurar backups.')) return;
  const backup = state.backups.find((entry) => entry.id === backupId);
  if (!backup) return;
  requestActionConfirmation({
    title: 'Restaurar backup',
    eyebrow: 'Respaldo local',
    message: `Se restaurara el backup del ${formatDateTime(backup.createdAt)} y se reemplazaran los datos actuales de esta sucursal.`,
    confirmLabel: 'Restaurar',
    onConfirm: () => {
      requestSensitiveAction('restaurar un backup', () => {
        const tenantId = backup.tenantId || state.activeTenantId;
        const branchId = backup.branchId || state.activeBranchId;

        if (tenantId) {
          if (!state.tenants[tenantId]) {
            state.tenants[tenantId] = {
              id: tenantId,
              name: backup.tenantName || 'Empresa restaurada',
              branches: []
            };
          }
          if (!Array.isArray(state.tenants[tenantId].branches)) state.tenants[tenantId].branches = [];
          if (branchId && !state.tenants[tenantId].branches.some((branch) => branch.id === branchId)) {
            state.tenants[tenantId].branches.push({
              id: branchId,
              name: backup.branchName || 'Sucursal restaurada'
            });
          }
          state.activeTenantId = tenantId;
          state.activeBranchId = branchId || state.tenants[tenantId].branches[0]?.id || '';
        }

        applyStoreToState(backup.payload || createEmptyStore());
        ensureBaseRecords();
        addLog('Backup restaurado', `${backup.tenantName || state.settings.businessName} ${backup.branchName || ''}`.trim());
        persist();
        render();
      });
      return true;
    }
  });
}

function resetApp() {
  if (!requireCapability('manage.reset', 'Solo el programador del POS puede reiniciar la demo.')) return;
  if (!state.appSettings?.demoMode) {
    alert('El modo demo esta desactivado. Reactivalo en Configuracion si deseas reiniciar la data local.');
    return;
  }
  requestActionConfirmation({
    title: 'Reiniciar demo',
    eyebrow: 'Modo demo',
    message: 'Se reiniciara la demo local completa y se perderan los datos actuales de esta instancia.',
    confirmLabel: 'Reiniciar demo',
    onConfirm: () => {
      requestSensitiveAction('reiniciar la demo local', () => {
        state = deepClone(defaultState);
        ensureBaseRecords();
        ensureEnhancementState();
        state.products = cloneTemplateProducts(state.settings.businessType);
        clearSensitiveAuthCache();
        persist();
        render();
      });
      return true;
    }
  });
}

function getRenderDiagnostics() {
  if (!window.__omegaRenderDiagnostics) {
    window.__omegaRenderDiagnostics = { errors: [] };
  }
  return window.__omegaRenderDiagnostics;
}

function rebuildCoreState() {
  const base = deepClone(defaultState);
  state = {
    ...base,
    ...state,
    appSettings: { ...base.appSettings, ...(state.appSettings && typeof state.appSettings === 'object' ? state.appSettings : {}) },
    settings: { ...base.settings, ...(state.settings && typeof state.settings === 'object' ? state.settings : {}) },
    counters: { ...base.counters, ...(state.counters && typeof state.counters === 'object' ? state.counters : {}) },
    tenants: state.tenants && typeof state.tenants === 'object' && !Array.isArray(state.tenants) ? state.tenants : {},
    stores: state.stores && typeof state.stores === 'object' && !Array.isArray(state.stores) ? state.stores : {}
  };
}

function runSafeRenderStep(name, handler) {
  try {
    handler();
  } catch (error) {
    const diagnostics = getRenderDiagnostics();
    diagnostics.errors.push({
      name,
      message: error?.message || 'Error desconocido'
    });
    console.error(`Omega POS render step failed: ${name}`, error);
  }
}

function renderSystemHealth() {
  if (!elements.systemHealthList) return;

  const diagnostics = getRenderDiagnostics();
  const tenant = getActiveTenant();
  const branch = getActiveBranch();
  const backupCount = Array.isArray(state.backups) ? state.backups.length : 0;
  const pendingSync = Array.isArray(state.syncQueue) ? state.syncQueue.length : 0;
  const lastBackup = state.backups?.[0]?.createdAt || state.appSettings?.lastBackupAt || '';
  const demoMode = Boolean(state.appSettings?.demoMode);
  const offlineMode = isOfflineMode();
  const autoLockMinutes = Math.max(0, Math.round(safeNumber(state.appSettings?.autoLockMinutes ?? defaultState.appSettings.autoLockMinutes)));

  const rows = [
    ['Empresa', tenant?.name || state.settings.businessName || 'Principal'],
    ['Sucursal', branch?.name || 'Principal'],
    ['Usuarios', String(state.users.length)],
    ['Productos', String(state.products.length)],
    ['Clientes', String(state.customers.length)],
    ['Pendientes sync', String(pendingSync)],
    ['Backups', backupCount ? `${backupCount}${lastBackup ? ` · ${formatDateTime(lastBackup)}` : ''}` : 'Sin backups'],
    ['Auto-bloqueo', autoLockMinutes > 0 ? `${autoLockMinutes} min` : 'Desactivado'],
    ['Render', diagnostics.errors.length ? `${diagnostics.errors.length} aviso(s)` : 'Estable'],
    ['Modo demo', demoMode ? 'Activo' : 'Desactivado'],
    ['Modo offline', offlineMode ? 'Activo' : 'Normal']
  ];

  elements.systemHealthList.innerHTML = rows.map(([label, value]) => `
    <div class="summary-row">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `).join('');
}

function renderStatusCards(target, items) {
  if (!target) return;
  target.innerHTML = items.map((item) => `
    <div class="status-card">
      <div class="status-card-head">
        <strong>${escapeHtml(item.label)}</strong>
        <span class="status-pill ${escapeHtml(item.tone || 'neutral')}">${escapeHtml(item.status)}</span>
      </div>
      <p class="muted">${escapeHtml(item.detail)}</p>
    </div>
  `).join('');
}

function renderCloudReadiness() {
  if (!elements.cloudReadinessList) return;

  const diagnostics = getRenderDiagnostics();
  const business = state.settings || defaultState.settings;
  const activeUsers = Array.isArray(state.users) ? state.users.filter((user) => user.role !== 'programador').length : 0;
  const backupCount = Array.isArray(state.backups) ? state.backups.length : 0;
  const pendingSync = Array.isArray(state.syncQueue) ? state.syncQueue.length : 0;
  const autoLockMinutes = Math.max(0, Math.round(safeNumber(state.appSettings?.autoLockMinutes ?? defaultState.appSettings.autoLockMinutes)));
  const demoMode = Boolean(state.appSettings?.demoMode);
  const cloudConnected = isCloudConnected();
  const tenantReady = Boolean(getActiveTenant());
  const branchReady = Boolean(getActiveBranch());
  const brandingReady = Boolean((business.businessName || '').trim() && (business.businessName || '').trim() !== defaultState.settings.businessName);
  const logoReady = Boolean((business.logoDataUrl || '').trim());
  const catalogReady = Array.isArray(state.products) && state.products.length > 0;
  const backupReady = Boolean(state.appSettings?.backupEnabled) && backupCount > 0;
  const securityReady = autoLockMinutes > 0 && !demoMode;
  const renderStable = diagnostics.errors.length === 0;
  const syncReady = pendingSync === 0;

  renderStatusCards(elements.cloudReadinessList, [
    {
      label: 'Sesion cloud',
      status: cloudConnected ? 'Conectada' : 'Local',
      tone: cloudConnected ? 'ok' : 'pending',
      detail: cloudConnected ? 'Esta instancia ya puede leer y guardar la sucursal actual en el backend cloud.' : 'Aun trabaja solo localmente. Conecta cloud para la demo SaaS.'
    },
    {
      label: 'Identidad comercial',
      status: brandingReady ? 'Lista' : 'Revisar',
      tone: brandingReady ? 'ok' : 'warn',
      detail: brandingReady ? 'Nombre comercial personalizado cargado.' : 'Personaliza el nombre del negocio para evitar textos de demo.'
    },
    {
      label: 'Logo y marca',
      status: logoReady ? 'Listo' : 'Opcional',
      tone: logoReady ? 'ok' : 'neutral',
      detail: logoReady ? 'La marca visual del cliente ya esta cargada.' : 'Puedes vender sin logo, pero con logo se ve mucho mas profesional.'
    },
    {
      label: 'Operacion inicial',
      status: catalogReady && activeUsers > 0 ? 'Lista' : 'Pendiente',
      tone: catalogReady && activeUsers > 0 ? 'ok' : 'pending',
      detail: catalogReady && activeUsers > 0 ? `${state.products.length} productos y ${activeUsers} usuario(s) operativos.` : 'Carga productos y al menos un usuario operativo antes de salir a produccion.'
    },
    {
      label: 'Aislamiento SaaS',
      status: tenantReady && branchReady ? 'Listo' : 'Revisar',
      tone: tenantReady && branchReady ? 'ok' : 'warn',
      detail: tenantReady && branchReady ? 'Empresa y sucursal activas para una migracion multiempresa ordenada.' : 'Define empresa y sucursal activas antes de llevar esta cuenta a cloud.'
    },
    {
      label: 'Seguridad operativa',
      status: securityReady ? 'Lista' : 'Revisar',
      tone: securityReady ? 'ok' : 'warn',
      detail: securityReady ? `Auto-bloqueo en ${autoLockMinutes} min y modo demo apagado.` : 'Activa auto-bloqueo y desactiva demo para entornos productivos.'
    },
    {
      label: 'Respaldo y sync',
      status: backupReady && syncReady ? 'Listo' : 'Atencion',
      tone: backupReady && syncReady ? 'ok' : 'warn',
      detail: backupReady && syncReady ? `${backupCount} backup(s) y cola limpia.` : `Backups: ${backupCount}. Pendientes de sync: ${pendingSync}.`
    },
    {
      label: 'Estabilidad de interfaz',
      status: renderStable ? 'Estable' : 'Revisar',
      tone: renderStable ? 'ok' : 'warn',
      detail: renderStable ? 'El ultimo render no reporta avisos.' : `${diagnostics.errors.length} aviso(s) detectados en el ultimo render.`
    }
  ]);
}

function renderModuleStatus() {
  if (!elements.moduleStatusList) return;

  renderStatusCards(elements.moduleStatusList, [
    {
      label: 'Base POS',
      status: 'Incluido',
      tone: 'ok',
      detail: 'Ventas, carrito, tickets, clientes, usuarios, caja y reportes.'
    },
    {
      label: 'Inventario Pro',
      status: 'Incluido',
      tone: 'ok',
      detail: 'Stock minimo, compras, movimientos, codigo de barras, lotes y caducidad.'
    },
    {
      label: 'Credito y cuentas',
      status: 'Incluido',
      tone: 'ok',
      detail: 'Cuentas por cobrar y pagar, abonos, historial y trazabilidad.'
    },
    {
      label: 'Restaurante',
      status: isRestaurantBusiness() ? 'Activo' : 'Disponible',
      tone: isRestaurantBusiness() ? 'ok' : 'neutral',
      detail: 'Mesas, HOLD por pedido, flujo mesero-caja y cobro posterior.'
    },
    {
      label: 'Multiempresa SaaS',
      status: getActiveTenant() ? 'Activo' : 'Listo',
      tone: getActiveTenant() ? 'ok' : 'neutral',
      detail: 'Aislamiento por empresa y sucursal, branding y respaldo por instancia.'
    },
    {
      label: 'Add-on WhatsApp',
      status: 'Siguiente',
      tone: 'pending',
      detail: 'Modulo futuro para respuestas automaticas, seguimiento y soporte comercial.'
    }
  ]);
}

function getActiveViewName() {
  const activeView = [...elements.views].find((view) => view.classList.contains('active'));
  return activeView ? activeView.id.replace('view-', '') : 'dashboard';
}

function runRenderPipeline() {
  const diagnostics = getRenderDiagnostics();
  diagnostics.errors = [];

  try {
    ensureBaseRecords();
  } catch (error) {
    diagnostics.errors.push({
      name: 'ensureBaseRecords',
      message: error?.message || 'Error desconocido'
    });
    console.error('Omega POS core recovery: ensureBaseRecords failed', error);
    rebuildCoreState();
    ensureBaseRecords();
  }

  try {
    ensureEnhancementState();
  } catch (error) {
    diagnostics.errors.push({
      name: 'ensureEnhancementState',
      message: error?.message || 'Error desconocido'
    });
    console.error('Omega POS core recovery: ensureEnhancementState failed', error);
    if (!Array.isArray(state.cashMovements)) state.cashMovements = [];
    ensureEnhancementState();
  }

  const activeView = getActiveViewName();

  runSafeRenderStep('renderBranding', renderBranding);
  runSafeRenderStep('renderTenantControls', renderTenantControls);
  runSafeRenderStep('renderSelects', renderSelects);
  runSafeRenderStep('applyRoleUi', applyRoleUi);
  runSafeRenderStep('applyDemoModeUi', applyDemoModeUi);
  runSafeRenderStep('applyLotTrackingUi', applyLotTrackingUi);
  runSafeRenderStep('renderShortcutList', renderShortcutList);

  if (activeView === 'dashboard') {
    runSafeRenderStep('renderDashboard', renderDashboard);
    runSafeRenderStep('renderSystemHealth', renderSystemHealth);
    runSafeRenderStep('renderCloudReadiness', renderCloudReadiness);
    runSafeRenderStep('renderModuleStatus', renderModuleStatus);
  }
  if (activeView === 'ventas') {
    runSafeRenderStep('renderCatalog', renderCatalog);
    runSafeRenderStep('renderCart', renderCart);
  }
  if (activeView === 'clientes') {
    runSafeRenderStep('renderCustomers', renderCustomers);
    runSafeRenderStep('renderReceivables', renderReceivables);
  }
  if (activeView === 'compras') {
    runSafeRenderStep('renderSuppliers', renderSuppliers);
    runSafeRenderStep('renderPayables', renderPayables);
    runSafeRenderStep('renderPurchases', renderPurchases);
  }
  if (activeView === 'inventario') {
    runSafeRenderStep('renderInventory', renderInventory);
  }
  if (activeView === 'reportes') {
    runSafeRenderStep('renderReports', renderReports);
    runSafeRenderStep('renderCashSummary', renderCashSummary);
  }
  if (activeView === 'configuracion') {
    runSafeRenderStep('syncSettingsForm', syncSettingsForm);
    runSafeRenderStep('renderUsers', renderUsers);
    runSafeRenderStep('renderBackups', renderBackups);
    runSafeRenderStep('renderSyncStatus', renderSyncStatus);
  }

  runSafeRenderStep('renderSystemHealth', renderSystemHealth);
  runSafeRenderStep('renderSessionSecurity', renderSessionSecurity);
}

function performRenderNow() {
  try {
    runRenderPipeline();
    window.__omegaRenderRecovered = false;
  } catch (error) {
    console.error('Omega POS render failure', error);

    if (!window.__omegaRenderRecovered) {
      window.__omegaRenderRecovered = true;
      rebuildCoreState();
      try {
        runRenderPipeline();
        persist();
        alert('Se corrigieron inconsistencias locales y el POS se recargo automaticamente.');
        return;
      } catch (recoveryError) {
        console.error('Omega POS recovery failure', recoveryError);
      }
    }

    alert('Se detecto un problema con los datos locales. Si algo sigue en blanco, usa Exportar datos JSON y luego Reiniciar demo.');
  }
}

function render() {
  if (!window.__omegaRenderScheduler) {
    window.__omegaRenderScheduler = { queued: false };
  }

  if (window.__omegaRenderScheduler.queued) return;
  window.__omegaRenderScheduler.queued = true;

  const flush = () => {
    window.__omegaRenderScheduler.queued = false;
    performRenderNow();
  };

  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(flush);
    return;
  }

  setTimeout(flush, 0);
}

if (window.omegaPos) {
  Object.assign(window.omegaPos, {
    loadHold,
    deleteHold,
    showSaleDetail,
    printSaleTicket,
    deleteUser,
    restoreBackup,
    resetApp,
    lockSession
  });
}

bindSidebarUserSwitcher();
bindSecurityLayer();
render();
