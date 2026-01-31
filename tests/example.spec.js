import { test, expect } from '@playwright/test';

test('Pos_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama siiyalaage gedhara yanavaa.');
  await page.getByText('මම සීයලාගෙ ගෙදර යනවා.').click();
});

test('Pos_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('me miss, mata adha raeta vitharak navathinna room ekak ganna puluvandha');
  await page.getByText('මෙ miss, මට අද රැට විතරක් නවතින්න room එකක් ගන්න පුලුවන්ද').click();
});

test('Pos_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata ooka balanna dhenna puluvandha');
  await page.getByText('මට ඕක බලන්න දෙන්න පුලුවන්ද').click();
});

test('Pos_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('dhakuNa balanna.');
  await page.getByText('දකුණ බලන්න.').click();
});

test('Pos_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama adha havasata pansal yanavaa saha hetath pansal yanavaa. ');
  await page.getByText('මම අද හවසට පන්සල් යනවා සහ හෙටත් පන්සල් යනවා. ').click();
});

test('Pos_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa yanne naethi nisa mama yanneth nae. ');
  await page.getByText('ඔයා යන්නෙ නැති නිස මම යන්නෙත් නැ.').click();
});

test('Pos_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama heta oyava ganna ennam.');
  await page.getByText('මම හෙට ඔයව ගන්න එන්නම්.').click();
});

test('Pos_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara athugaanavaa.');
  await page.getByText('මම ගෙදර අතුගානවා.').click();
});

test('Pos_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama iiye class giyaa.');
  await page.getByText('මම ඊයෙ class ගියා.').click();
});

test('Pos_Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakara obee potha dhenna');
  await page.getByText('කරුණාකර ඔබේ පොත දෙන්න').click();
});

test('Pos_Fun_0011 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eeka hari lassanayi.');
  await page.getByText('ඒක හරි ලස්සනයි.').click();
});

test('Pos_Fun_0012 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api pansal yanavaa.');
  await page.getByText('අපි පන්සල් යනවා.').click();
});

test('Pos_Fun_0013 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama yanna enne naee.');
  await page.getByText('මම යන්න එන්නෙ නෑ.').click();
});

test('Pos_Fun_0014 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api oyaata help karanna kaemathi meeting eka karanna.');
  await page.getByText('අපි ඔයාට help කරන්න කැමති meeting එක කරන්න.').click();
});

test('Pos_Fun_0015 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api kandy yanavaa.');
  await page.getByText('අපි kandy යනවා').click();
});

test('Pos_Fun_0016 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Rs.5000 k mama gaththaa mallita dhenna.');
  await page.getByText('Rs.5000 ක් මම ගත්තා මල්ලිට දෙන්න.').click();
});

test('Pos_Fun_0017 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hari hari lassanayi.');
  await page.getByText('හරි හරි ලස්සනයි.').click();
});

test('Pos_Fun_0018 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('aayuboovan!.');
  await page.getByText('ආයුබෝවන්!.').click();
});

test('Pos_Fun_0019 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama bath kanna yanava  saha passe movie ekak balanavaa.');
  await page.getByText('මම බත් කන්න යනව  සහ පස්සෙ movie එකක් බලනවා.').click();
});

test('Pos_Fun_0020 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('samaavenna');
  await page.getByText('සමාවෙන්න').click();
});

test('Pos_Fun_0021 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('heta enakota magee physics potha  geenna puluvandha?');
  await page.getByText('හෙට එනකොට මගේ physics පොත  ගේන්න පුලුවන්ද?').click();
});

test('Pos_Fun_0022 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('9.30 AM ta enavaa');
  await page.getByText('9.30 AM ට එනවා').click();
});

test('Pos_Fun_0023 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('2026-02-04 enavaa.');
  await page.getByText('2026-02-04 එනවා.').click();
});

test('Pos_Fun_0024 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('vesek pooya labana sathiyee enavaa mama  kuduvak hadhanna hithan innavaa akkaa mata udhavu karanavaa kivvaa api kuudu hatharak hadhanavaa mata harima sathutuyi eekata.');
  await page.getByText('වෙසෙක් පෝය ලබන සතියේ එනවා මම  කුඩුවක් හදන්න හිතන් ඉන්නවා අක්කා මට උදවු කරනවා කිව්වා අපි කූඩු හතරක් හදනවා මට හරිම සතුටුයි ඒකට .').click();
});

test('Neg_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('matanatannaoonee');
  await page.getByText('මටනටන්නඕනේ').click();
});

test('Neg_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('suba#upandhinayak*@oyaata');
  await page.getByText('සුබ#උපන්දිනයක්*@ඔයාට').click();
});

test('Neg_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa hodhindha????');
  await page.getByText('ඔයා හොදින්ද????').click();
});

test('Neg_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('ela machan supiri .');
  await page.getByText('ela machan supiri .').click();
});

test('Neg_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama        kanna      yanavaa');
  await page.getByText('මම        කන්න      යනවා').click();
});

test('Neg_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('hetaapinuvaraenavaa');
  await page.getByText('හෙටාපිනුවරැනවා').click();
});

test('Neg_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('MaMa  NiDhAGaNnA YaNaVaA');
  await page.getByText('මම  ණිධඟණ්ණ YඅණVඅඅ').click();
});

test('Neg_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Excuse me api yanavaa');
  await page.getByText('Excuse මෙ අපි යනවා').click();
});

test('Neg_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama #$% gedhara.');
  await page.getByText('මම #$% ගෙදර.').click();
});

test('Neg _Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('adoo machan ela kiri supiri bQQ mQQ kaemathii.');
  await page.getByText('අඩෝ මචන් එල කිරි සුපිරි බං මං කැමතී.').click();
});