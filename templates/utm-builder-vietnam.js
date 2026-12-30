/**
 * MạnhWiki Clean UTM Builder (Chuẩn 4 tham số viết thường không dấu cho GA4)
 * Tài liệu chi tiết: https://manh.wiki/gan-utm-va-tracking-do-hieu-qua-ban-hang/
 */

function slugifyUtm(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function buildUtmUrl(baseUrl, { source, medium, campaign, content }) {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', slugifyUtm(source));
  url.searchParams.set('utm_medium', slugifyUtm(medium));
  url.searchParams.set('utm_campaign', slugifyUtm(campaign));
  url.searchParams.set('utm_content', slugifyUtm(content));
  return url.toString();
}

if (require.main === module) {
  console.log(
    buildUtmUrl('https://manh.wiki/roas-hoa-von/', {
      source: 'tiktok',
      medium: 'short_video',
      campaign: 'tinh_roas_hoa_von_2027',
      content: 'hook_roas_3_van_lo'
    })
  );
}

module.exports = { buildUtmUrl, slugifyUtm };
