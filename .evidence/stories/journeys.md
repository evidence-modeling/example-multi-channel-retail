# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

<a id="journey-cart-checkout"></a>

## 消费者选购两件商品并签约

起点故事 [`cart-checkout`](story.md#story-cart-checkout)

```mermaid
flowchart TD
  s1["1. 销售方 · 购物车组合报价"]
  s2["2. 采购方 · 采购订单合同"]
  s1 --> s2
  s3["3. 销售方 · 支付货款请求"]
  s2 --> s3
  s4["4. 采购方 · 支付货款凭证"]
  s3 --> s4
  s5["5. 采购方 · 发货请求"]
  s4 --> s5
  s6["6. 销售方 · 发货凭证"]
  s5 --> s6
  s7["7. 销售方 · 签收请求"]
  s6 --> s7
  s8["8. 采购方 · 签收凭证"]
  s7 --> s8
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-cart-checkout-step-1"></a>1 | 线上组合下单 · [消费者选购两件商品并签约：线上组合下单](story.md#story-cart-checkout-online) | `cart-checkout-online#cart` | 销售方 · 购物车组合报价 | [`proposeProposalCart`](../delivery/release/paths/carts.json#/post) · `ev:propose-cart` |
| <a id="journey-cart-checkout-step-2"></a>2 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#sign` | 采购方 · 采购订单合同 | [`sign-from-proposal.cartContractPurchaseOrder`](../delivery/release/paths/carts--cartId--purchase-orders.json#/post) · `ev:sign-purchase-order` |
| <a id="journey-cart-checkout-step-3"></a>3 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#pay` | 销售方 · 支付货款请求 | [`requestRequestPayment`](../delivery/release/paths/purchase-orders--contractId--payment.json#/post) · `ev:request-payment` |
| <a id="journey-cart-checkout-step-4"></a>4 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#paid` | 采购方 · 支付货款凭证 | [`confirmConfirmationPayment`](../delivery/release/paths/purchase-orders--contractId--payment--confirmation.json#/post) · `ev:confirm-payment` |
| <a id="journey-cart-checkout-step-5"></a>5 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#ship` | 采购方 · 发货请求 | [`requestRequestShipment`](../delivery/release/paths/purchase-orders--contractId--shipment.json#/post) · `ev:request-shipment` |
| <a id="journey-cart-checkout-step-6"></a>6 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#sent` | 销售方 · 发货凭证 | [`confirmConfirmationShipment`](../delivery/release/paths/purchase-orders--contractId--shipment--confirmation.json#/post) · `ev:confirm-shipment` |
| <a id="journey-cart-checkout-step-7"></a>7 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#receive` | 销售方 · 签收请求 | [`requestRequestReceipt`](../delivery/release/paths/purchase-orders--contractId--receipt.json#/post) · `ev:request-receipt` |
| <a id="journey-cart-checkout-step-8"></a>8 | 采购订单 · [消费者选购两件商品并签约](story.md#story-cart-checkout) | `cart-checkout#received` | 采购方 · 签收凭证 | [`confirmConfirmationReceipt`](../delivery/release/paths/purchase-orders--contractId--receipt--confirmation.json#/post) · `ev:confirm-receipt` |

<a id="journey-wholesale-order"></a>

## 企业买家经过两轮还价后签约

起点故事 [`wholesale-order`](story.md#story-wholesale-order)

```mermaid
flowchart TD
  s1["1. 采购方 · 首轮询价"]
  s2["2. 销售方 · 首轮报价"]
  s1 --> s2
  s3["3. 采购方 · 还价单"]
  s2 --> s3
  s4["4. 销售方 · 终版报价"]
  s3 --> s4
  s5["5. 采购方 · 采购订单合同"]
  s4 --> s5
  s6["6. 销售方 · 支付货款请求"]
  s5 --> s6
  s7["7. 采购方 · 支付货款凭证"]
  s6 --> s7
  s8["8. 采购方 · 发货请求"]
  s7 --> s8
  s9["9. 销售方 · 发货凭证"]
  s8 --> s9
  s10["10. 销售方 · 签收请求"]
  s9 --> s10
  s11["11. 采购方 · 签收凭证"]
  s10 --> s11
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-wholesale-order-step-1"></a>1 | 企业采购协商 · [企业买家经过两轮还价后签约：企业采购协商](story.md#story-wholesale-order-wholesale) | `wholesale-order-wholesale#inquire` | 采购方 · 首轮询价 | [`openRfpInquiry`](../delivery/release/paths/inquiries.json#/post) · `ev:open-inquiry` |
| <a id="journey-wholesale-order-step-2"></a>2 | 企业采购协商 · [企业买家经过两轮还价后签约：企业采购协商](story.md#story-wholesale-order-wholesale) | `wholesale-order-wholesale#initial` | 销售方 · 首轮报价 | [`proposeProposalInitialQuotation`](../delivery/release/paths/inquiries--inquiryId--initial-quotations.json#/post) · `ev:propose-initial-quotation` |
| <a id="journey-wholesale-order-step-3"></a>3 | 企业采购协商 · [企业买家经过两轮还价后签约：企业采购协商](story.md#story-wholesale-order-wholesale) | `wholesale-order-wholesale#counter` | 采购方 · 还价单 | [`openRfpCounterInquiry`](../delivery/release/paths/initial-quotations--initialQuotationId--counter-inquiries.json#/post) · `ev:open-counter-inquiry` |
| <a id="journey-wholesale-order-step-4"></a>4 | 企业采购协商 · [企业买家经过两轮还价后签约：企业采购协商](story.md#story-wholesale-order-wholesale) | `wholesale-order-wholesale#final` | 销售方 · 终版报价 | [`proposeProposalFinalQuotation`](../delivery/release/paths/counter-inquiries--inquiryId--final-quotations.json#/post) · `ev:propose-final-quotation` |
| <a id="journey-wholesale-order-step-5"></a>5 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#sign` | 采购方 · 采购订单合同 | [`sign-from-proposal.final-quotationContractPurchaseOrder`](../delivery/release/paths/final-quotations--finalQuotationId--purchase-orders.json#/post) · `ev:sign-purchase-order` |
| <a id="journey-wholesale-order-step-6"></a>6 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#pay` | 销售方 · 支付货款请求 | [`requestRequestPayment`](../delivery/release/paths/purchase-orders--contractId--payment.json#/post) · `ev:request-payment` |
| <a id="journey-wholesale-order-step-7"></a>7 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#paid` | 采购方 · 支付货款凭证 | [`confirmConfirmationPayment`](../delivery/release/paths/purchase-orders--contractId--payment--confirmation.json#/post) · `ev:confirm-payment` |
| <a id="journey-wholesale-order-step-8"></a>8 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#ship` | 采购方 · 发货请求 | [`requestRequestShipment`](../delivery/release/paths/purchase-orders--contractId--shipment.json#/post) · `ev:request-shipment` |
| <a id="journey-wholesale-order-step-9"></a>9 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#sent` | 销售方 · 发货凭证 | [`confirmConfirmationShipment`](../delivery/release/paths/purchase-orders--contractId--shipment--confirmation.json#/post) · `ev:confirm-shipment` |
| <a id="journey-wholesale-order-step-10"></a>10 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#receive` | 销售方 · 签收请求 | [`requestRequestReceipt`](../delivery/release/paths/purchase-orders--contractId--receipt.json#/post) · `ev:request-receipt` |
| <a id="journey-wholesale-order-step-11"></a>11 | 采购订单 · [企业买家经过两轮还价后签约](story.md#story-wholesale-order) | `wholesale-order#received` | 采购方 · 签收凭证 | [`confirmConfirmationReceipt`](../delivery/release/paths/purchase-orders--contractId--receipt--confirmation.json#/post) · `ev:confirm-receipt` |
