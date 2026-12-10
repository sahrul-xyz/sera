const assert = require('node:assert/strict')
const fs = require('node:fs')
const routeFiles = [
  ['Properties', 'properties', 'SpvProperties', 'Properties'],
  ['RoomsTenants', 'rooms-tenants', 'SpvRoomsTenants', 'Rooms & Tenants'],
  ['Transactions', 'transactions', 'SpvTransactions', 'Transactions'],
  ['FinancialReports', 'financial-reports', 'SpvFinancialReports', 'Financial Reports'],
  ['Distribution', 'distribution', 'SpvDistribution', 'Distribution'],
  ['Profile', 'profile', 'SpvProfile', 'My Profile'],
]
const routes = fs.readFileSync('src/routes.tsx', 'utf8')
const layout = fs.readFileSync('src/layouts/SpvLayout.tsx', 'utf8')
for (const [file, path, component, label] of routeFiles) {
  assert.ok(fs.existsSync(`src/pages/spv/${file}.tsx`), `${file} page exists`)
  assert.match(routes, new RegExp(`path: '${path}', Component: ${component}`), `${file} route exists`)
  assert.ok(layout.includes(`label: '${label}'`) || layout.includes(`to: '/spv/${path}'`) || layout.includes(`to="/spv/${path}"`), `${label} navigation exists`)
}
const rooms = fs.readFileSync('src/pages/spv/RoomsTenants.tsx', 'utf8')
assert.match(rooms, /properties/)
assert.doesNotMatch(rooms, /tenant\.name|tenantName|Occup(ied|ancy)/i)
const transactionsPage = fs.readFileSync('src/pages/spv/Transactions.tsx', 'utf8')
assert.match(transactionsPage, /loadSpvTransactions/)
const reportsPage = fs.readFileSync('src/pages/spv/FinancialReports.tsx', 'utf8')
assert.match(reportsPage, /loadSpvTransactions/)
assert.match(reportsPage, /summarizeSpvTransactions/)
const distribution = fs.readFileSync('src/pages/spv/Distribution.tsx', 'utf8')
assert.match(distribution, /distributions/)
assert.match(distribution, /useState/)
assert.match(distribution, /period/)
assert.match(distribution, /series/)
assert.match(distribution, /Tidak ada data/)
const transactions = transactionsPage
assert.match(transactions, /type="submit"/)
assert.match(transactions, /Rental Payments/)
assert.match(transactions, /Expenses & Maintenance/)
assert.match(transactions, /localStorage|saveSpvTransactions/)
assert.match(transactions, /required/)
const reports = reportsPage
assert.match(reports, /Gross Rental Cash/)
assert.match(reports, /Direct Expenses/)
assert.match(reports, /Shared Expenses/)
assert.match(reports, /Distribution Pool/)
assert.match(reports, /propertyId/)
assert.match(reports, /period/)
const dashboard = fs.readFileSync('src/pages/spv/Dashboard.tsx', 'utf8')
assert.match(dashboard, /loadSpvTransactions/)
assert.doesNotMatch(dashboard, /subscriptions|distributions/)
console.log('SPV route and transaction reporting checks passed')
