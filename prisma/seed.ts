import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();
const categories = [
  { name: 'Клавиатуры', slug: 'keyboards' },
  { name: 'Мыши', slug: 'mice' },
  { name: 'Наушники', slug: 'headsets' },
  { name: 'Мониторы', slug: 'monitors' },
  { name: 'Аксессуары', slug: 'accessories' },
];
const products = [
  ['AURA 75 PRO', 'aura-75-pro', 'keyboards', 1499000, 1799000, 24, 'KEYBOARD', 'lime', true, 'Механическая клавиатура с алюминиевым корпусом, тактильными переключателями и настраиваемой RGB-подсветкой. Формат 75%, горячая замена переключателей, подключение по USB-C и Bluetooth.'],
  ['PHANTOM X1', 'phantom-x1', 'mice', 899000, 1099000, 36, 'MOUSE', 'purple', true, 'Сверхлёгкая беспроводная игровая мышь с точным оптическим сенсором, частотой опроса до 1000 Гц и автономностью до 70 часов.'],
  ['NOVA STUDIO', 'nova-studio', 'headsets', 1999000, null, 12, 'HEADSET', 'orange', true, 'Полноразмерная гарнитура с объёмным звуком, амбушюрами из пены с эффектом памяти, съёмным микрофоном и удобной посадкой.'],
  ['VOID 27 QHD', 'void-27-qhd', 'monitors', 3299000, 3699000, 9, 'MONITOR', 'blue', true, 'Игровой монитор 27 дюймов, разрешение QHD, частота обновления 180 Гц и IPS-матрица для насыщенного изображения и плавного движения.'],
  ['AURA 65 MINI', 'aura-65-mini', 'keyboards', 1099000, null, 31, 'KEYBOARD', 'purple', false, 'Компактная механическая клавиатура 65% с шумоизоляцией корпуса, настраиваемой подсветкой и качественными PBT-кейкапами.'],
  ['PULSE AIR', 'pulse-air', 'mice', 649000, 799000, 18, 'MOUSE', 'lime', false, 'Эргономичная беспроводная мышь весом всего 59 граммов. Отличный выбор для быстрых игровых сессий и повседневной работы.'],
  ['ECHO MIC', 'echo-mic', 'accessories', 1199000, null, 16, 'MIC', 'blue', false, 'Конденсаторный USB-микрофон для стримов, созвонов и записи голоса. Сенсорное отключение звука и удобная стойка.'],
  ['CORE DESK MAT', 'core-desk-mat', 'accessories', 299000, 349000, 50, 'PAD', 'orange', false, 'Большой коврик 900 × 400 мм с гладкой тканевой поверхностью, прошитыми краями и нескользящим основанием.'],
  ['HALO WIRELESS', 'halo-wireless', 'headsets', 1599000, 1799000, 20, 'HEADSET', 'purple', false, 'Беспроводная гарнитура с низкой задержкой, пространственным звуком и мягкими амбушюрами для долгих игровых сессий.'],
  ['FRAME 24 FHD', 'frame-24-fhd', 'monitors', 1899000, null, 14, 'MONITOR', 'lime', false, 'Универсальный монитор 24 дюйма с частотой 165 Гц, высокой контрастностью и регулировкой наклона.'],
] as const;
async function main() {
  for (const category of categories) await prisma.category.upsert({ where: { slug: category.slug }, update: { name: category.name }, create: category });
  for (const [name, slug, categorySlug, priceKopecks, oldPriceKopecks, stock, visual, accent, featured, description] of products) {
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: categorySlug } });
    await prisma.product.upsert({ where: { slug }, update: {}, create: { name, slug, description, priceKopecks, oldPriceKopecks, stock, visual, accent, featured, categoryId: category.id } });
  }
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) throw new Error('SEED_ADMIN_PASSWORD must be at least 12 characters');
    const passwordHash = await hash(password, 12);
    await prisma.user.upsert({ where: { email }, update: { role: Role.ADMIN }, create: { name: 'Администратор', email, passwordHash, role: Role.ADMIN } });
    console.log(`Admin ready: ${email}`);
  } else console.log('Admin was not created. Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to enable it.');
  console.log(`Seed complete: ${products.length} products, ${categories.length} categories.`);
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
