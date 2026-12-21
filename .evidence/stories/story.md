# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **采购订单**
  - 消费者选购两件商品并签约 \(cart\-checkout\)
  - 企业买家经过两轮还价后签约 \(wholesale\-order\)
    - 发货逾期后退回货款 \(overdue\-refund\) ← wholesale\-order\#ship
- **线上组合下单**
  - 消费者选购两件商品并签约：线上组合下单 \(cart\-checkout\-online\)
- **企业采购协商**
  - 企业买家经过两轮还价后签约：企业采购协商 \(wholesale\-order\-wholesale\)

## 采购订单

<a id="story-cart-checkout"></a>

### 消费者选购两件商品并签约

**业务目标**：逐步核对消费者选购两件商品并签约中的单据流转、经办责任与履约依据。

#### 1. 采购方接受组合报价并签约《采购订单合同》

2026年4月3日 09:00 UTC · 采购方（消费者）

[`sign-from-proposal.cartContractPurchaseOrder`](../delivery/release/openapi.json#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post) · `ev:sign-purchase-order`


这一步以《购物车组合报价》为依据。

2026年4月3日 09:00 UTC，采购方接受组合报价并签约《采购订单合同》。

##### 采购订单合同

- 组合成交额（分）：1800
- 签署时间：2026年4月3日 09:00 UTC
- 选购商品：tea、cup

> **协同待办**：待接续支付货款请求、发货请求、签收请求，责任方待明确。

#### 2. 销售方请支付《支付货款请求》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`requestRequestPayment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post) · `ev:request-payment`

- **承接第 1 步**：采购方接受组合报价并签约《采购订单合同》

这一步以《采购订单合同》为依据。

2026年4月3日 09:00 UTC，销售方请支付《支付货款请求》。

##### 支付货款请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待采购方于2026年4月4日 09:00 UTC前接续支付货款凭证。

#### 3. 采购方确认支付《支付货款凭证》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`confirmConfirmationPayment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post) · `ev:confirm-payment`

- **承接第 2 步**：销售方请支付《支付货款请求》

这一步以《支付货款请求》为依据。

2026年4月3日 09:00 UTC，采购方确认支付《支付货款凭证》。

##### 支付货款凭证

- 确认时间：2026年4月3日 09:00 UTC

> **协同待办**：待采购方接续发货请求。

#### 4. 采购方要求发货《发货请求》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`requestRequestShipment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post) · `ev:request-shipment`

- **承接第 1 步**：采购方接受组合报价并签约《采购订单合同》
- **承接第 3 步**：采购方确认支付《支付货款凭证》

这一步以《采购订单合同》、《支付货款凭证》为依据。

2026年4月3日 09:00 UTC，采购方要求发货《发货请求》。

##### 发货请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待销售方于2026年4月4日 09:00 UTC前接续发货凭证。

#### 5. 销售方确认发货《发货凭证》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`confirmConfirmationShipment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post) · `ev:confirm-shipment`

- **承接第 4 步**：采购方要求发货《发货请求》

这一步以《发货请求》为依据。

2026年4月3日 09:00 UTC，销售方确认发货《发货凭证》。

##### 发货凭证

- 确认时间：2026年4月3日 09:00 UTC

> **协同待办**：待销售方接续签收请求。

#### 6. 销售方请签收《签收请求》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`requestRequestReceipt`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post) · `ev:request-receipt`

- **承接第 1 步**：采购方接受组合报价并签约《采购订单合同》
- **承接第 5 步**：销售方确认发货《发货凭证》

这一步以《采购订单合同》、《发货凭证》为依据。

2026年4月3日 09:00 UTC，销售方请签收《签收请求》。

##### 签收请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待采购方于2026年4月4日 09:00 UTC前接续签收凭证。

#### 7. 采购方确认收货《签收凭证》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`confirmConfirmationReceipt`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post) · `ev:confirm-receipt`

- **承接第 6 步**：销售方请签收《签收请求》

这一步以《签收请求》为依据。

2026年4月3日 09:00 UTC，采购方确认收货《签收凭证》。

##### 签收凭证

- 确认时间：2026年4月3日 09:00 UTC

<a id="story-overdue-refund"></a>

### 发货逾期后退回货款

**业务目标**：逐步核对发货逾期后退回货款中的单据流转、经办责任与履约依据。

#### 1. 采购方申请退回货款《逾期退款请求》

2026年4月5日 09:00 UTC · 采购方（企业买家、消费者）

[`branch-relation.request.refund-request.shipmentRequestRefund`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post) · `ev:compensate-refund`


这一步以《发货请求》为依据。

2026年4月5日 09:00 UTC，采购方申请退回货款《逾期退款请求》。

##### 逾期退款请求

- 发起时间：2026年4月5日 09:00 UTC
- 截止时间：2026年4月6日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待销售方于2026年4月6日 09:00 UTC前接续逾期退款凭证。

#### 2. 销售方确认退款《逾期退款凭证》

2026年4月5日 09:00 UTC · 销售方（品牌商家）

[`confirmConfirmationRefund`](../delivery/release/openapi.json#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post) · `ev:confirm-refund`

- **承接第 1 步**：采购方申请退回货款《逾期退款请求》

这一步以《逾期退款请求》为依据。

2026年4月5日 09:00 UTC，销售方确认退款《逾期退款凭证》。

##### 逾期退款凭证

- 确认时间：2026年4月5日 09:00 UTC

<a id="story-wholesale-order"></a>

### 企业买家经过两轮还价后签约

**业务目标**：逐步核对企业买家经过两轮还价后签约中的单据流转、经办责任与履约依据。

#### 1. 采购方接受终版报价并签约《采购订单合同》

2026年4月3日 09:00 UTC · 采购方（企业买家）

[`sign-from-proposal.final-quotationContractPurchaseOrder`](../delivery/release/openapi.json#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post) · `ev:sign-purchase-order`


这一步以《终版报价》为依据。

2026年4月3日 09:00 UTC，采购方接受终版报价并签约《采购订单合同》。

##### 采购订单合同

- 成交单价（分）：950
- 成交商品：tea
- 签署时间：2026年4月3日 09:00 UTC

> **协同待办**：待接续支付货款请求、发货请求、签收请求，责任方待明确。

#### 2. 销售方请支付《支付货款请求》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`requestRequestPayment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post) · `ev:request-payment`

- **承接第 1 步**：采购方接受终版报价并签约《采购订单合同》

这一步以《采购订单合同》为依据。

2026年4月3日 09:00 UTC，销售方请支付《支付货款请求》。

##### 支付货款请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待采购方于2026年4月4日 09:00 UTC前接续支付货款凭证。

#### 3. 采购方确认支付《支付货款凭证》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`confirmConfirmationPayment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post) · `ev:confirm-payment`

- **承接第 2 步**：销售方请支付《支付货款请求》

这一步以《支付货款请求》为依据。

2026年4月3日 09:00 UTC，采购方确认支付《支付货款凭证》。

##### 支付货款凭证

- 确认时间：2026年4月3日 09:00 UTC

> **协同待办**：待采购方接续发货请求。

#### 4. 采购方要求发货《发货请求》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`requestRequestShipment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post) · `ev:request-shipment`

- **承接第 1 步**：采购方接受终版报价并签约《采购订单合同》
- **承接第 3 步**：采购方确认支付《支付货款凭证》

这一步以《采购订单合同》、《支付货款凭证》为依据。

2026年4月3日 09:00 UTC，采购方要求发货《发货请求》。

##### 发货请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待销售方于2026年4月4日 09:00 UTC前接续发货凭证。

#### 5. 销售方确认发货《发货凭证》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`confirmConfirmationShipment`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post) · `ev:confirm-shipment`

- **承接第 4 步**：采购方要求发货《发货请求》

这一步以《发货请求》为依据。

2026年4月3日 09:00 UTC，销售方确认发货《发货凭证》。

##### 发货凭证

- 确认时间：2026年4月3日 09:00 UTC

> **协同待办**：待销售方接续签收请求。

#### 6. 销售方请签收《签收请求》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`requestRequestReceipt`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post) · `ev:request-receipt`

- **承接第 1 步**：采购方接受终版报价并签约《采购订单合同》
- **承接第 5 步**：销售方确认发货《发货凭证》

这一步以《采购订单合同》、《发货凭证》为依据。

2026年4月3日 09:00 UTC，销售方请签收《签收请求》。

##### 签收请求

- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待采购方于2026年4月4日 09:00 UTC前接续签收凭证。

#### 7. 采购方确认收货《签收凭证》

2026年4月3日 09:00 UTC · 采购方（企业买家、消费者）

[`confirmConfirmationReceipt`](../delivery/release/openapi.json#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post) · `ev:confirm-receipt`

- **承接第 6 步**：销售方请签收《签收请求》

这一步以《签收请求》为依据。

2026年4月3日 09:00 UTC，采购方确认收货《签收凭证》。

##### 签收凭证

- 确认时间：2026年4月3日 09:00 UTC

## 线上组合下单

<a id="story-cart-checkout-online"></a>

### 消费者选购两件商品并签约：线上组合下单

**业务目标**：逐步核对消费者选购两件商品并签约：线上组合下单中的单据流转、经办责任与履约依据。

#### 1. 销售方核定组合价《购物车组合报价》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`proposeProposalCart`](../delivery/release/openapi.json#/paths/~1carts/post) · `ev:propose-cart`

2026年4月3日 09:00 UTC，销售方核定组合价《购物车组合报价》，载明组合成交额（分）为1800。

##### 购物车组合报价

- sku\_ids：tea、cup
- 发起时间：2026年4月3日 09:00 UTC
- 组合成交额（分）：1800（由组合定价器的「核定组合价」提供）
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）
- 选购商品：tea、cup（由组合定价器的「核定组合价」提供）

## 企业采购协商

<a id="story-wholesale-order-wholesale"></a>

### 企业买家经过两轮还价后签约：企业采购协商

**业务目标**：逐步核对企业买家经过两轮还价后签约：企业采购协商中的单据流转、经办责任与履约依据。

#### 1. 采购方询问批量采购条件《首轮询价》

2026年4月3日 09:00 UTC · 采购方（企业买家）

[`openRfpInquiry`](../delivery/release/openapi.json#/paths/~1inquiries/post) · `ev:open-inquiry`

2026年4月3日 09:00 UTC，采购方询问批量采购条件《首轮询价》。

##### 首轮询价

- 询价数量：50
- 询价商品：tea
- 发起时间：2026年4月3日 09:00 UTC
- sku\_id：tea
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待销售方于2026年4月4日 09:00 UTC前接续首轮报价。

#### 2. 销售方提交首轮报价《首轮报价》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`proposeProposalInitialQuotation`](../delivery/release/openapi.json#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post) · `ev:propose-initial-quotation`

- **承接第 1 步**：采购方询问批量采购条件《首轮询价》

这一步以《首轮询价》为依据。

2026年4月3日 09:00 UTC，销售方提交首轮报价《首轮报价》。

##### 首轮报价

- 首轮单价（分）：1100
- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待采购方接续还价单。

#### 3. 采购方提出还价《还价单》

2026年4月3日 09:00 UTC · 采购方（企业买家）

[`openRfpCounterInquiry`](../delivery/release/openapi.json#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post) · `ev:open-counter-inquiry`

- **承接第 2 步**：销售方提交首轮报价《首轮报价》

这一步以《首轮报价》为依据。

2026年4月3日 09:00 UTC，采购方提出还价《还价单》。

##### 还价单

- 还价单价（分）：900
- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）

> **协同待办**：待销售方于2026年4月4日 09:00 UTC前接续终版报价。

#### 4. 销售方确认成交报价《终版报价》

2026年4月3日 09:00 UTC · 销售方（品牌商家）

[`proposeProposalFinalQuotation`](../delivery/release/openapi.json#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post) · `ev:propose-final-quotation`

- **承接第 3 步**：采购方提出还价《还价单》

这一步以《还价单》为依据。

2026年4月3日 09:00 UTC，销售方确认成交报价《终版报价》。

##### 终版报价

- 成交单价（分）：950
- 发起时间：2026年4月3日 09:00 UTC
- 截止时间：2026年4月4日 09:00 UTC（按「发起后有效二十四小时」自动核算）
