/**
 * MạnhWiki Break-even ROAS & Net Unit Profit Calculator (VN E-commerce 2027)
 * Bản chạy trực tuyến 0đ: https://manh.wiki/roas-hoa-von/
 */

function calculateUnitEconomics({
  sellingPrice,        // Giá bán thu khách (VNĐ)
  cogs,                // Giá vốn hàng hoá (VNĐ)
  platformFeeRate = 0.17, // Tổng phí sàn Shopee/TikTok 2027 (~15–19%)
  packagingCost = 5000,   // Hộp, túi, băng keo, in đơn (VNĐ)
  taxRate = 0.015,        // Thuế bán hàng TMĐT hộ kinh doanh (1,5%)
  returnRate = 0.08,      // Tỷ lệ hoàn hàng COD/sàn (8%)
  adsCostPerOrder = 0     // Chi phí Ads thực tế/đơn (VNĐ)
}) {
  const platformFee = Math.round(sellingPrice * platformFeeRate);
  const taxCost = Math.round(sellingPrice * taxRate);
  const returnProvision = Math.round((packagingCost + adsCostPerOrder + sellingPrice * 0.03) * returnRate / (1 - returnRate));
  const profitBeforeAds = sellingPrice - cogs - platformFee - packagingCost - taxCost - Math.round(sellingPrice * 0.04 * returnRate);
  const maxCpa = Math.max(0, profitBeforeAds);
  const breakevenRoas = maxCpa > 0 ? Number((sellingPrice / maxCpa).toFixed(2)) : Infinity;
  const netProfitPerOrder = profitBeforeAds - adsCostPerOrder;

  return {
    sellingPrice,
    platformFee,
    taxCost,
    profitBeforeAds,
    maxCpa,
    breakevenRoas,
    netProfitPerOrder,
    returnProvisionEstimate: returnProvision
  };
}

if (require.main === module) {
  const sample = calculateUnitEconomics({
    sellingPrice: 250000,
    cogs: 105000,
    platformFeeRate: 0.17,
    packagingCost: 5000,
    taxRate: 0.015,
    returnRate: 0.08,
    adsCostPerOrder: 65000
  });
  console.log('=== MẠNHWIKI UNIT ECONOMICS CHECK (manh.wiki/roas-hoa-von/) ===');
  console.table(sample);
}

module.exports = { calculateUnitEconomics };
