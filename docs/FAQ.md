# Ticore 官方 FAQ 文档
> 本文档用于智能客服的知识库，请确保所有信息准确无误。
> 版本: 2026-08-23
> 适用范围: Ticore 全球独立站
> 数据源: backend/config/mysql_init.sql（products 表 16 条 SKU）

---

## 一、产品信息 (Product Information)

### 1. 产品材质 (Materials)

**Q: Ticore 商品使用什么材质？**
A: Ticore 保温杯 / 水瓶类产品采用 **316 食品级不锈钢** 材质，马克杯采用 **高品质陶瓷** 材质，确保耐用性和食品安全性。[reference:0][reference:1]

**Q: 产品是否含 BPA（双酚A）？**
A: 不含。Ticore 所有产品均使用安全、环保的材料，不含 BPA 等有害物质。[reference:2]

### 2. 产品系列与规格 (Series & Specifications)

**Q: Ticore 有哪些产品系列？**
A: 目前提供 **8 个系列**：[reference:3]
- **summer-cool（夏日清凉系列）**：清爽夏日风格，包含横纹星形保温杯与果饮吸管杯。
- **sweet-cool（甜酷系列）**：Y2K 风格，潮酷个性设计。
- **girly-dream（少女梦境系列）**：蕾丝、蝴蝶结、萌兔等浪漫少女元素。
- **elegant-floral（优雅花卉系列）**：百合、银杏、春日花园等优雅花卉图案。
- **classic-minimalist（经典极简系列）**：波点、菱形格纹等永不过时的简约设计。
- **fantasy-theme（奇幻主题系列）**：星空夜光、沙漠仙人掌、阿拉丁等奇幻元素。
- **holiday-limited（节日限定系列）**：圣诞等节日限量款。
- **luxury-premium（奢华高端系列）**：珍珠手柄等奢华设计，送礼佳选。

**Q: Ticore 各系列的风格特点是什么？**
A:
- **summer-cool（夏日清凉）**：清爽、活力，适合年轻人及夏季使用
- **sweet-cool（甜酷系列）**：Y2K 潮酷风格，适合追求个性的年轻人
- **girly-dream（少女梦境）**：浪漫、甜美，适合女生或送礼
- **elegant-floral（优雅花卉）**：优雅、文艺，适合职场女性或花卉爱好者
- **classic-minimalist（经典极简）**：简约、百搭，适合所有人群
- **fantasy-theme（奇幻主题）**：趣味、创意，适合年轻人或作为礼物
- **holiday-limited（节日限定）**：节日氛围、限量收藏，适合节日送礼
- **luxury-premium（奢华高端）**：高端、精致，适合送礼或重要场合使用

**Q: 不同场景下应该选哪个系列？**
A: 根据您的使用场景，推荐如下：
- **户外运动 / 徒步 / 健身房**：推荐 **summer-cool**（轻便）或 **sweet-cool**（潮酷个性）
- **办公 / 日常通勤**：推荐 **classic-minimalist**（简约）或 **elegant-floral**（优雅）
- **送礼 / 生日 / 节日**：推荐 **luxury-premium**（奢华珍珠手柄）或 **holiday-limited**（节日限定）
- **少女心 / 浪漫风格**：推荐 **girly-dream**（蕾丝、蝴蝶结、萌兔）
- **夜间 / 派对 / 趣味**：推荐 **fantasy-theme**（星空夜光、阿拉丁）
- **夏日 / 冷饮 / 果茶**：推荐 **summer-cool** 系列中的吸管杯（straw-cup）

**Q: 有哪些容量规格可选？**
A: 我们提供 **5 种容量选择**：12oz、16oz、20oz、24oz、32oz。完整 SKU 列表如下：[reference:4][reference:5]
- Striped Star Thermal Flask - 16oz（summer-cool / tumbler）- $26.99
- Fruit Party Straw Cup - 24oz（summer-cool / straw-cup）- $29.99
- Hot Girl Large Thermal Flask - 32oz（sweet-cool / large-tumbler）- $34.99
- Punk Rivet Thermal Flask - 20oz（sweet-cool / tumbler）- $28.99
- Ballet Lace Bow Thermal Flask - 16oz（girly-dream / tumbler）- $27.99
- Cute Bunny Bow Thermal Flask - 16oz（girly-dream / tumbler）- $24.99
- Lily Floral Thermal Flask - 20oz（elegant-floral / tumbler）- $29.99
- Spring Garden Ceramic Mug - 12oz（elegant-floral / mug）- $19.99
- Ginkgo Autumn Thermal Flask - 16oz（elegant-floral / tumbler）- $26.99
- Classic Polka Dot Flask - 16oz（classic-minimalist / tumbler）- $22.99
- Quilted Diamond Pattern Flask - 16oz（classic-minimalist / tumbler）- $25.99
- Starry Night Glow Flask - 20oz（fantasy-theme / tumbler）- $32.99
- Desert Cactus Thermal Flask - 16oz（fantasy-theme / tumbler）- $24.99
- Aladdin Magic Thermal Flask - 20oz（fantasy-theme / tumbler）- $30.99
- Christmas Fair Isle Bear Flask - 16oz（holiday-limited / tumbler）- $27.99
- Pearl Handle Large Flask - 32oz（luxury-premium / large-tumbler）- $39.99

**Q: 商品分为哪些类别？**
A: 主要分为 **4 类**：
- `tumbler`（随行杯）：标准容量保温杯，覆盖大部分系列
- `large-tumbler`（大容量随行杯）：32oz 大容量款式
- `straw-cup`（吸管杯）：自带吸管设计，适合冷饮
- `mug`（马克杯）：陶瓷材质，办公场景首选

**Q: 我应该选保温杯（tumbler）还是吸管杯（straw-cup）？**
A:
- **tumbler（保温杯）**：密封性好，保温保冷效果佳，适合通勤、户外
- **straw-cup（吸管杯）**：自带吸管，适合冷饮、果茶、办公室或家中使用
- **mug（马克杯）**：陶瓷材质，适合热咖啡 / 茶，办公室场景

**Q: 商品的价格范围是多少？**
A: 价格区间为 **$19.99 至 $39.99**，具体价格因系列和容量而异。最低价为 Spring Garden Ceramic Mug（$19.99），最高价为 Pearl Handle Large Flask（$39.99）。

**Q: 如何查看商品的详细规格？**
A: 请访问商品详情页面，查看完整的产品规格和描述信息。

### 3. 产品使用与保养 (Care & Use)

**Q: 如何保养不锈钢 / 陶瓷产品？**
A: 建议使用温和的清洁剂和软布清洗，避免使用钢丝球或含氯清洁剂。[reference:6] 清洗后擦干存放，避免长时间接触盐、酸性饮料或漂白剂。[reference:7]

**Q: 商品是否支持洗碗机清洗？**
A: 否。为延长产品使用寿命，建议手洗。[reference:8]

**Q: 不锈钢产品会生锈吗？**
A: 正常使用情况下不会生锈。如出现斑点或变色，可用专用清洁剂擦拭去除。[reference:9]

**Q: 哪些产品适合装热饮 / 咖啡？**
A: 所有不锈钢保温杯（`tumbler`、`large-tumbler`、`straw-cup`）都适合装热饮，保温效果良好。陶瓷马克杯（`mug`）也适合热饮，但不保温。

**Q: 哪些产品适合装碳酸饮料？**
A: 建议使用 `straw-cup`（吸管杯）或敞口设计的 `mug`。保温杯密封性较强，装碳酸饮料可能导致开盖时液体喷溅。

**Q: 可以放冰箱冷藏吗？**
A: 可以。所有 Ticore 产品均可放入冰箱冷藏，但请勿放入冷冻室，以免液体结冰导致产品变形。

## 二、订单与物流 (Orders & Shipping)

**Q: 支持哪些地区配送？**
A: 目前支持 **欧美地区** 跨境配送。

**Q: 订单处理时间多久？**
A: 订单通常在 **1-2 个工作日** 内处理并发货。

**Q: 是否提供物流追踪？**
A: 是的，订单发货后会提供追踪号码，可在账户订单页面查询。

**Q: 运费如何计算？**
A: 运费根据订单金额和配送地址自动计算，结算时可见。

## 三、售后与退换货 (After-Sales & Returns)

**Q: 7 天破损售后政策是什么？**
A: 收到商品 **7 天内**，如发现商品存在质量问题或运输破损，可申请免费退换货。

**Q: 退换货的条件是什么？**
A: 商品需保持完好无损、未使用状态，且原包装完整。

**Q: 退换货的流程是什么？**
A:
1. 在订单详情页提交申请；
2. 客服将在 **24 小时内** 联系确认；
3. 确认后寄回商品。

**Q: 退换货运费由谁承担？**
A: **质量问题 / 运输破损**：运费由 Ticore 承担；**非质量问题**：需客户承担退回运费。

**Q: 退款需要多久到账？**
A: 退款在收到退货并确认后 **3-5 个工作日** 内处理，具体到账时间取决于支付方式。

## 四、支付与账户 (Payment & Account)

**Q: 支持哪些支付方式？**
A: 支持信用卡、PayPal、Apple Pay、Google Pay 等。

**Q: 支付是否安全？**
A: 是的，所有支付交易均经过加密处理，确保信息安全。

**Q: 如何查询订单状态？**
A: 登录账户后，在"我的订单"页面查看。订单状态包括：待付款、已付款、待发货、已发货、已完成、已取消。

**Q: 如何取消订单？**
A: 在订单发货前可在订单详情页申请取消，已发货订单需联系客服处理。

## 五、批发与定制 (Wholesale & Custom)

**Q: 是否支持批量采购？**
A: 是的，我们欢迎企业客户和批发商批量采购。

**Q: 批量采购有优惠吗？**
A: 量大优惠，具体折扣根据采购数量而定，请联系客服获取报价。

**Q: 批量采购最小起订量是多少？**
A: 建议单次采购 **50 件以上**，具体可与客服协商。

**Q: 批量采购支持定制吗？**
A: 支持，大批量订单可协商定制服务（如 LOGO、包装等）。

## 六、账户与安全 (Account & Security)

**Q: 如何注册账户？**
A: 点击页面右上角"账户"图标，选择"注册"，填写邮箱和密码即可。

**Q: 忘记密码怎么办？**
A: 在登录页面点击"忘记密码"，按提示重置密码。

**Q: 如何联系客服？**
A: 您可以通过网站右下角在线客服气泡或"联系我们"页面提交咨询。

**Q: 如何联系人工客服？**
A: 您可以通过以下方式联系我们：
- 网站右下角在线客服气泡，点击"转人工"
- 发送邮件至 **support@ticore.com**
- 通过"联系我们"页面提交表单

人工客服工作时间：**周一至周五 9:00-18:00（EST）**，我们会在 **24 小时内** 回复。

**Q: 未收录问题如何处理？**
A: 如您的问题未在 FAQ 中找到答案，请联系人工客服获取专业解答。

---

## English Version

## I. Product Information

### 1. Materials

**Q: What materials are Ticore products made of?**
A: Ticore thermal flasks / water bottles are made of **316 food-grade stainless steel**, while mugs are made of **high-quality ceramic**, ensuring durability and food safety.[reference:0][reference:1]

**Q: Do products contain BPA (Bisphenol A)?**
A: No. All Ticore products are made of safe, eco-friendly materials and do not contain BPA or other harmful substances.[reference:2]

### 2. Series & Specifications

**Q: What product series does Ticore offer?**
A: We currently offer **8 series**:[reference:3]
- **summer-cool**: Refreshing summer style, includes striped star flask and fruit straw cup.
- **sweet-cool**: Y2K style, trendy and edgy design.
- **girly-dream**: Lace, bows, and bunny motifs for a romantic girly vibe.
- **elegant-floral**: Lily, ginkgo, and spring garden floral patterns.
- **classic-minimalist**: Polka dots and diamond quilting—timeless minimalism.
- **fantasy-theme**: Glow-in-the-dark stars, desert cactus, Aladdin-inspired designs.
- **holiday-limited**: Christmas and other holiday limited editions.
- **luxury-premium**: Pearl handles and other luxury designs—great for gifting.

**Q: What are the style characteristics of each Ticore series?**
A:
- **summer-cool**: Refreshing and energetic, suitable for young people and summer use
- **sweet-cool**: Y2K trendy style, suitable for trendsetters
- **girly-dream**: Romantic and sweet, suitable for girls or as gifts
- **elegant-floral**: Elegant and literary, suitable for office workers or floral enthusiasts
- **classic-minimalist**: Simple and versatile, suitable for everyone
- **fantasy-theme**: Fun and creative, suitable for young people or as gifts
- **holiday-limited**: Festive and collectible, suitable for holiday gifting
- **luxury-premium**: High-end and refined, suitable for gifts or important occasions

**Q: Which series should I choose for different scenarios?**
A: Based on your usage scenario, we recommend:
- **Outdoor / Hiking / Gym**: summer-cool (lightweight) or sweet-cool (trendy)
- **Office / Daily Commute**: classic-minimalist (minimalist) or elegant-floral (elegant)
- **Gifting / Birthday / Holiday**: luxury-premium (pearl handle) or holiday-limited (limited edition)
- **Romantic / Girly Style**: girly-dream (lace, bows, bunny)
- **Night / Party / Fun**: fantasy-theme (glow-in-the-dark, Aladdin)
- **Summer / Iced Drinks / Fruit Tea**: summer-cool straw cup

**Q: What capacities are available?**
A: We offer **5 capacities**: 12oz, 16oz, 20oz, 24oz, 32oz. Full SKU list:[reference:4][reference:5]
- Striped Star Thermal Flask - 16oz (summer-cool / tumbler) - $26.99
- Fruit Party Straw Cup - 24oz (summer-cool / straw-cup) - $29.99
- Hot Girl Large Thermal Flask - 32oz (sweet-cool / large-tumbler) - $34.99
- Punk Rivet Thermal Flask - 20oz (sweet-cool / tumbler) - $28.99
- Ballet Lace Bow Thermal Flask - 16oz (girly-dream / tumbler) - $27.99
- Cute Bunny Bow Thermal Flask - 16oz (girly-dream / tumbler) - $24.99
- Lily Floral Thermal Flask - 20oz (elegant-floral / tumbler) - $29.99
- Spring Garden Ceramic Mug - 12oz (elegant-floral / mug) - $19.99
- Ginkgo Autumn Thermal Flask - 16oz (elegant-floral / tumbler) - $26.99
- Classic Polka Dot Flask - 16oz (classic-minimalist / tumbler) - $22.99
- Quilted Diamond Pattern Flask - 16oz (classic-minimalist / tumbler) - $25.99
- Starry Night Glow Flask - 20oz (fantasy-theme / tumbler) - $32.99
- Desert Cactus Thermal Flask - 16oz (fantasy-theme / tumbler) - $24.99
- Aladdin Magic Thermal Flask - 20oz (fantasy-theme / tumbler) - $30.99
- Christmas Fair Isle Bear Flask - 16oz (holiday-limited / tumbler) - $27.99
- Pearl Handle Large Flask - 32oz (luxury-premium / large-tumbler) - $39.99

**Q: What product categories are available?**
A: Four main categories:
- `tumbler`: Standard-capacity thermal flask, covers most series
- `large-tumbler`: 32oz large-capacity style
- `straw-cup`: Built-in straw, ideal for cold drinks
- `mug`: Ceramic material, office-friendly

**Q: Should I choose a tumbler or a straw-cup?**
A:
- **tumbler**: Good seal, excellent heat/cold retention, suitable for commuting, outdoors
- **straw-cup**: Built-in straw, ideal for iced drinks, fruit tea, office or home use
- **mug**: Ceramic material, perfect for hot coffee/tea, office-friendly

**Q: What is the price range?**
A: Prices range from **$19.99 to $39.99**, varying by series and capacity. Lowest: Spring Garden Ceramic Mug ($19.99); Highest: Pearl Handle Large Flask ($39.99).

**Q: How can I view detailed product specifications?**
A: Please visit the product detail page for complete specifications and descriptions.

### 3. Care & Use

**Q: How do I care for stainless steel / ceramic products?**
A: Clean with mild detergent and a soft cloth. Avoid steel wool or chlorine-based cleaners.[reference:6] Dry thoroughly after washing; avoid prolonged contact with salt, acidic beverages, or bleach.[reference:7]

**Q: Are products dishwasher safe?**
A: No. Hand washing is recommended to extend product life.[reference:8]

**Q: Will stainless steel products rust?**
A: Under normal use, they will not rust. If spots or discoloration appear, use a dedicated stainless steel cleaner to remove them.[reference:9]

**Q: Which products are suitable for hot drinks / coffee?**
A: All stainless steel thermal flasks (`tumbler`, `large-tumbler`, `straw-cup`) are suitable for hot drinks with good heat retention. Ceramic mugs (`mug`) are also suitable but do not insulate.

**Q: Which products are suitable for carbonated drinks?**
A: We recommend using `straw-cup` or open-top `mug` for carbonated drinks. Sealed thermal flasks may cause splashing when opened due to pressure buildup.

**Q: Can products be refrigerated?**
A: Yes, all Ticore products can be refrigerated. However, do not place them in the freezer, as liquid expansion may cause deformation.

## II. Orders & Shipping

**Q: Which regions do you ship to?**
A: Currently we support cross-border shipping to **European and American regions**.

**Q: How long does order processing take?**
A: Orders are typically processed and shipped within **1-2 business days**.

**Q: Is tracking available?**
A: Yes, a tracking number will be provided once the order ships. You can check it in your account's order page.

**Q: How is shipping cost calculated?**
A: Shipping cost is automatically calculated based on order amount and delivery address, visible at checkout.

## III. After-Sales & Returns

**Q: What is your 7-day damage warranty?**
A: Within **7 days** of receiving your order, if the product has quality issues or shipping damage, you can apply for a free return or exchange.

**Q: What are the return conditions?**
A: Products must be in original, unused condition with all packaging intact.

**Q: What is the return process?**
A:
1. Submit a return request from the order detail page;
2. Customer service will contact you within **24 hours** to confirm;
3. Ship the item back after confirmation.

**Q: Who pays for return shipping?**
A: **Quality issues / shipping damage**: Ticore covers return shipping. **Non-quality issues**: Customer pays return shipping.

**Q: How long does a refund take?**
A: Refunds are processed within **3-5 business days** after receiving and verifying the returned item. Actual timing depends on payment method.

## IV. Payment & Account

**Q: What payment methods do you accept?**
A: Credit cards, PayPal, Apple Pay, Google Pay, etc.

**Q: Is payment secure?**
A: Yes, all payment transactions are encrypted to ensure information security.

**Q: How can I check my order status?**
A: Log in and view your orders on the "My Orders" page. Order statuses include: Pending Payment, Paid, Pending Shipment, Shipped, Completed, Cancelled.

**Q: How can I cancel an order?**
A: You can request cancellation from the order detail page before shipment. For shipped orders, please contact customer service.

## V. Wholesale & Custom

**Q: Do you support bulk purchasing?**
A: Yes, we welcome enterprise customers and wholesalers for bulk purchases.

**Q: Are there discounts for bulk purchases?**
A: Volume discounts are available based on quantity. Please contact customer service for a quote.

**Q: What is the minimum order quantity for wholesale?**
A: We recommend a minimum of **50 units** per order. Specific terms can be negotiated.

**Q: Is customization available for bulk orders?**
A: Yes, customization services (such as LOGO, packaging) are available for large-volume orders.

## VI. Account & Security

**Q: How do I register an account?**
A: Click the "Account" icon at the top right, select "Register", and fill in your email and password.

**Q: What if I forgot my password?**
A: Click "Forgot Password" on the login page and follow the instructions to reset.

**Q: How can I contact customer service?**
A: You can reach us via the online chat bubble at the bottom right of the website, or through the "Contact Us" page.

**Q: How can I reach human support?**
A: You can contact us through:
- Live chat bubble at the bottom right, click "Human Support"
- Email: **support@ticore.com**
- "Contact Us" page form

Business hours: **Mon-Fri 9:00-18:00 (EST)**. We respond within **24 hours**.

**Q: What if my question is not in the FAQ?**
A: If you cannot find the answer in the FAQ, please contact our human customer service for professional assistance.
