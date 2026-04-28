import fs from 'fs';

const fileKey = 'k5al3Jqe6S03vc5IFHXOyU';
const token = 'figd_AjBGWk5ve-nTXsJ4gjol4HPDNensiUSvh4WKtM8Z';

const icons = {
  homeActive: '417:481',
  homeInactive: '417:481',
  myGigsActive: '417:484',
  myGigsInactive: '417:484',
  walletActive: '417:488',
  walletInactive: '417:488',
  profileIcon: '417:496',
  mapCenter: '417:499',
  messageIcon: '422:621',
  notificationIcon: '422:634',
  locationPin: '422:686',
  locationPinSmall: '422:686',
  calendarIcon: '422:797',
  eyeIcon: '26:371',
  searchIcon: '337:910',
  filterIcon: '422:639',
  heartOutline: '337:695',
  heartBold: '446:4036',
  heartSmall: '446:4036',
  plusIcon: '446:4025',
  minusIcon: '446:4053',
  giftIcon: '446:4046',
  redeemIcon: '444:1704',
  starIcon: '515:5349'
};

const uniqueIds = Array.from(new Set(Object.values(icons))).join(',');

async function run() {
  console.log('Fetching SVGs from Figma...');
  const url = `https://api.figma.com/v1/images/${fileKey}?ids=${uniqueIds}&format=svg`;
  const res = await fetch(url, { headers: { 'X-Figma-Token': token } });
  const data = await res.json();
  
  if (data.err) {
    console.error('Figma Error:', data.err);
    return;
  }

  const images = data.images;
  
  for (const [name, id] of Object.entries(icons)) {
    const svgUrl = images[id];
    if (svgUrl) {
      console.log(`Downloading ${name}.svg...`);
      const svgRes = await fetch(svgUrl);
      const svgText = await svgRes.text();
      fs.writeFileSync(`assets/images/${name}.svg`, svgText);
    } else {
      console.log(`Missing link for ${name} (${id})`);
    }
  }
  
  let content = fs.readFileSync('src/constants/theme.ts', 'utf8');
  for (const name of Object.keys(icons)) {
    content = content.replace(
      new RegExp(`${name}: require\\('@/assets/images/placeholder.svg'\\)`),
      `${name}: require('@/assets/images/${name}.svg')`
    );
  }
  fs.writeFileSync('src/constants/theme.ts', content);

  console.log('Done downloading SVGs and updating theme.ts.');
}
run();
