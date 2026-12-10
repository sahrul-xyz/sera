const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const source = fs.readFileSync('src/data/spvTransactions.ts', 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exported = {}
const storage = new Map()
const sandbox = { exports: exported, module: { exports: exported }, localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) } }
vm.runInNewContext(`${compiled}\nmodule.exports = exports`, sandbox)
const { loadSpvTransactions, saveSpvTransactions, summarizeSpvTransactions } = exported
const initialRows = loadSpvTransactions()
assert.equal(initialRows.length, 6)
assert.deepEqual(JSON.parse(JSON.stringify(initialRows.map(({ propertyId, period, type, category, amount }) => ({ propertyId, period, type, category, amount })))), [
  { propertyId: 'PROP-001', period: '2026-11', type: 'income', category: 'Rental Payments', amount: 15000000 },
  { propertyId: 'PROP-001', period: '2026-11', type: 'expense', category: 'Listrik', amount: 800000 },
  { propertyId: 'PROP-001', period: '2026-11', type: 'expense', category: 'Air', amount: 300000 },
  { propertyId: 'PROP-001', period: '2026-11', type: 'expense', category: 'Internet', amount: 350000 },
  { propertyId: 'PROP-001', period: '2026-11', type: 'expense', category: 'Kebersihan', amount: 500000 },
  { propertyId: 'PROP-001', period: '2026-11', type: 'expense', category: 'Perbaikan', amount: 400000 },
])
assert.equal(summarizeSpvTransactions(initialRows, 'PROP-001', '2026-11').directExpenses, 2350000)
assert.equal(summarizeSpvTransactions(initialRows, 'PROP-001', '2026-11').distributionPool, 12650000)
assert.deepEqual(JSON.parse(JSON.stringify(loadSpvTransactions())), JSON.parse(JSON.stringify(initialRows)))
const rows = [
  { id: '1', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'income', category: 'Rental', amount: 15000000, status: 'Received' },
  { id: '2', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Electricity', amount: 1000000, status: 'Received' },
  { id: '3', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Shared', amount: 500000, status: 'Received' },
  { id: '4', propertyId: 'PROP-002', period: '2026-10', date: '2026-10-30', type: 'income', category: 'Rental', amount: 8000000, status: 'Pending' },
]
saveSpvTransactions(rows)
assert.deepEqual(JSON.parse(JSON.stringify(loadSpvTransactions())), rows)
assert.deepEqual(JSON.parse(JSON.stringify(summarizeSpvTransactions(loadSpvTransactions(), 'PROP-001', '2026-11'))), { income: 15000000, directExpenses: 1000000, sharedExpenses: 500000, maintenanceReserve: 0, managementFee: 0, distributionPool: 13500000 })
assert.deepEqual(JSON.parse(JSON.stringify(summarizeSpvTransactions(loadSpvTransactions(), 'PROP-002', '2026-10'))), { income: 0, directExpenses: 0, sharedExpenses: 0, maintenanceReserve: 0, managementFee: 0, distributionPool: 0 })
storage.set('sera-spv-transactions', '[]')
assert.deepEqual(JSON.parse(JSON.stringify(loadSpvTransactions())), [])
storage.set('sera-spv-transactions', '{invalid')
assert.deepEqual(JSON.parse(JSON.stringify(loadSpvTransactions())), [])
console.log('SPV transaction storage and summary checks passed')
