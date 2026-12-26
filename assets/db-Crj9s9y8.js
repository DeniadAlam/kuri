import{m as e,s as t,u as n}from"./engine-Dh5O_ycu.js";var r=[],i=[],a={},o=n({}.DATA_DIR||`data`),s=t(o,`uploads`),c=new e(t(o,`shop.db`));c.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name_bn TEXT NOT NULL, name_en TEXT NOT NULL, sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, category_id INTEGER NOT NULL REFERENCES categories(id),
  name_bn TEXT NOT NULL, name_en TEXT NOT NULL, sci TEXT DEFAULT '',
  short_bn TEXT DEFAULT '', short_en TEXT DEFAULT '', desc_bn TEXT DEFAULT '', desc_en TEXT DEFAULT '', guide_bn TEXT DEFAULT '', guide_en TEXT DEFAULT '',
  light INTEGER DEFAULT 2, water INTEGER DEFAULT 2, ease INTEGER DEFAULT 1, toxic INTEGER DEFAULT 0,
  model TEXT DEFAULT '', images TEXT DEFAULT '[]', featured INTEGER DEFAULT 0, active INTEGER DEFAULT 1, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS variants (
  id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  label_bn TEXT NOT NULL, label_en TEXT NOT NULL, price INTEGER NOT NULL, compare_price INTEGER DEFAULT 0,
  cost INTEGER DEFAULT 0, stock INTEGER DEFAULT 0, sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT UNIQUE NOT NULL, pass TEXT NOT NULL,
  district TEXT DEFAULT '', address TEXT DEFAULT '', created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS signups (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, email_key TEXT NOT NULL, pass TEXT NOT NULL,
  code TEXT NOT NULL, tries INTEGER DEFAULT 0, sends INTEGER DEFAULT 1, sent_at INTEGER NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS wishlist (customer_id INTEGER REFERENCES customers(id) ON DELETE CASCADE, product_id INTEGER REFERENCES products(id) ON DELETE CASCADE, PRIMARY KEY (customer_id, product_id));
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY, no TEXT UNIQUE NOT NULL, customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
  name TEXT NOT NULL, phone TEXT NOT NULL, district TEXT NOT NULL, address TEXT NOT NULL, note TEXT DEFAULT '',
  subtotal INTEGER NOT NULL, discount INTEGER DEFAULT 0, coupon TEXT DEFAULT '', delivery INTEGER DEFAULT 0, total INTEGER NOT NULL, cost INTEGER DEFAULT 0,
  pay_method TEXT NOT NULL, pay_ref TEXT DEFAULT '', pay_status TEXT DEFAULT 'unpaid', status TEXT DEFAULT 'pending',
  courier TEXT DEFAULT '', tracking TEXT DEFAULT '', admin_note TEXT DEFAULT '', seen INTEGER DEFAULT 0, demo INTEGER DEFAULT 0, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS orders_time ON orders(created_at);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE, product_id INTEGER, variant_id INTEGER,
  name_bn TEXT, name_en TEXT, label_bn TEXT, label_en TEXT, price INTEGER NOT NULL, cost INTEGER DEFAULT 0, qty INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS items_order ON order_items(order_id);
CREATE TABLE IF NOT EXISTS order_events (id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE, status TEXT NOT NULL, note TEXT DEFAULT '', at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS coupons (
  id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL, type TEXT NOT NULL, value INTEGER DEFAULT 0, min_total INTEGER DEFAULT 0,
  max_uses INTEGER DEFAULT 0, used INTEGER DEFAULT 0, expires_at INTEGER DEFAULT 0, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS inquiries (id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, plant TEXT DEFAULT '', qty TEXT DEFAULT '', message TEXT DEFAULT '', status TEXT DEFAULT 'new', demo INTEGER DEFAULT 0, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE, customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL, name TEXT NOT NULL, rating INTEGER NOT NULL, body TEXT DEFAULT '', status TEXT DEFAULT 'pending', created_at INTEGER NOT NULL, UNIQUE(product_id, customer_id));
CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, type TEXT NOT NULL, product_id INTEGER, sid TEXT NOT NULL, demo INTEGER DEFAULT 0, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS events_time ON events(at, type);
CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, pass TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, kind TEXT NOT NULL, user_id INTEGER NOT NULL, expires_at INTEGER NOT NULL);
`),c.prepare(`SELECT 1 AS n FROM pragma_table_info('customers') WHERE name = 'email'`).get()||(c.exec(`ALTER TABLE customers ADD COLUMN email TEXT`),c.exec(`ALTER TABLE customers ADD COLUMN email_key TEXT`)),c.exec(`CREATE UNIQUE INDEX IF NOT EXISTS customers_email ON customers(email_key)`);var l=new Map,u=e=>l.get(e)||(l.set(e,c.prepare(e)),l.get(e)),d=(e,...t)=>u(e).all(...t),f=(e,...t)=>u(e).get(...t),p=(e,...t)=>u(e).run(...t);function m(e){c.exec(`BEGIN IMMEDIATE`);try{let t=e();return c.exec(`COMMIT`),t}catch(e){throw c.exec(`ROLLBACK`),e}}function h(e,t){let n=Object.keys(t);return Number(p(`INSERT INTO ${e} (${n.join(`,`)}) VALUES (${n.map(()=>`?`).join(`,`)})`,...Object.values(t)).lastInsertRowid)}function g(e,t,n){let r=Object.keys(n);r.length&&p(`UPDATE ${e} SET ${r.map(e=>e+`=?`).join(`,`)} WHERE id=?`,...Object.values(n),t)}var _={store_bn:`কুঁড়ি`,store_en:`Kuri`,tagline_bn:`টিস্যু কালচার প্ল্যান্ট`,tagline_en:`Tissue culture plants`,phone:``,whatsapp:``,email:``,facebook:``,address_bn:``,address_en:``,notice_bn:``,notice_en:``,policy_en:`# If a plant arrives damaged
Send us a photo within 24 hours of delivery with your order number. We will replace the plant or refund it.
# Changing your mind
Plants are living things, so we cannot take them back once they have been planted. You can cancel for free any time before the parcel leaves us.`,policy_bn:`# গাছ নষ্ট অবস্থায় পেলে
পাওয়ার ২৪ ঘণ্টার মধ্যে অর্ডার নম্বরসহ একটা ছবি পাঠান। আমরা গাছ বদলে দেব বা টাকা ফেরত দেব।
# মত বদলালে
গাছ জীবন্ত জিনিস, তাই লাগানোর পর ফেরত নেওয়া যায় না। পার্সেল পাঠানোর আগে যেকোনো সময় বিনা খরচে অর্ডার বাতিল করতে পারেন।`,fee_dhaka:80,fee_outside:130,free_over:2e3,low_stock:15,cod:!0,bkash:``,nagad:``};function v(){let e={..._};for(let t of d(`SELECT key, value FROM settings`))t.key in e&&(e[t.key]=JSON.parse(t.value));return e}function y(e){m(()=>{for(let[t,n]of Object.entries(e)){if(!(t in _))continue;let e=typeof _[t],r=e===`number`?Math.max(0,Math.round(Number(n)||0)):e===`boolean`?!!n:String(n??``).trim().slice(0,t.startsWith(`policy`)?5e3:400);p(`INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`,t,JSON.stringify(r))}})}f(`SELECT id FROM categories LIMIT 1`)||m(()=>{let e={};r.forEach((t,n)=>{e[t.slug]=h(`categories`,{...t,sort:n})});let t=Date.now();i.forEach((n,r)=>{let{cat:i,variants:o,...s}=n,c=h(`products`,{...s,...a[n.slug],category_id:e[i],created_at:t-r*1e3});o.forEach((e,t)=>h(`variants`,{product_id:c,...e,sort:t}))})});export{o as DATA_DIR,_ as DEFAULT_SETTINGS,s as UPLOAD_DIR,d as all,c as db,f as get,h as insert,p as run,y as saveSettings,v as settings,m as tx,g as update};