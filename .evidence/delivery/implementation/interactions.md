# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343"></a>

## [首轮询价列表](slices/cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343.json)

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6"></a>

### 首轮询价列表

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1) · [前端对接](tasks.md#implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d) · [HTTP 验收](tasks.md#implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b)
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6--cd22d93047b45fb040204e232222ad998b8d99412fceb0523234e710825fbebd"></a>

#### `read.context-wholesale-699913e541b4#get-7`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listRfpInquiry` · `GET /inquiries`
- **场景前置** `wholesale-order-wholesale#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da"></a>

### 首轮询价列表

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1) · [前端对接](tasks.md#implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d) · [HTTP 验收](tasks.md#implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b)
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da--ab90f82c622dd9278d259ca50e8a39c477e91038891e497adca49b9e8ae3b5e2"></a>

#### `read.context-wholesale-699913e541b4#get-8`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listRfpInquiry` · `GET /inquiries`
- **场景前置** `wholesale-order-wholesale#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f"></a>

## [读取资源集合](slices/cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f.json)

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e"></a>

### 读取资源集合

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **关联任务** [服务端](tasks.md#implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060) · [前端对接](tasks.md#implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a) · [HTTP 验收](tasks.md#implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215)
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e--d51e7c01243f86d98bf8ba5fe051dcf2d6389666ce4ca9889296b6e77de01ea2"></a>

#### `read.context-wholesale-699913e541b4#get-5`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listRfpCounterInquiry` · `GET /initial-quotations/{initialQuotationId}/counter-inquiries`
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd"></a>

### 读取资源集合

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **关联任务** [服务端](tasks.md#implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060) · [前端对接](tasks.md#implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a) · [HTTP 验收](tasks.md#implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215)
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd--dc28238b1e9de62855cd79ea1e459f35a1ba09974ca853890e95aa2553a396c5"></a>

#### `read.context-wholesale-699913e541b4#get-6`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listRfpCounterInquiry` · `GET /initial-quotations/{initialQuotationId}/counter-inquiries`
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18"></a>

## [购物车组合报价列表](slices/cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18.json)

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e"></a>

### 购物车组合报价列表

- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426) · [前端对接](tasks.md#implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7) · [HTTP 验收](tasks.md#implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a)
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e--f6ebe6b9cc1f71e64233bbf61490dce6de6bc7246367842c1602d269efd9e862"></a>

#### `read.context-online-6bcd83a298c8#get-2`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `listProposalCart` · `GET /carts`
- **场景前置** `cart-checkout-online#cart`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7"></a>

### 购物车组合报价列表

- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426) · [前端对接](tasks.md#implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7) · [HTTP 验收](tasks.md#implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a)
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7--f9bb3043839682e1234466cc97e684481d65efdce5fcf6108cea7826c7c495bb"></a>

#### `read.context-online-6bcd83a298c8#get-1`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `listProposalCart` · `GET /carts`
- **场景前置** `cart-checkout-online#cart`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b"></a>

## [读取资源集合](slices/cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b.json)

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222"></a>

### 读取资源集合

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b) · [前端对接](tasks.md#implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e) · [HTTP 验收](tasks.md#implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee)
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222--ea426acbdbaf369d7d154b042ba7fa92cfb8e028d952dba6e11dd8fdcbb0f56f"></a>

#### `read.context-wholesale-699913e541b4#get-4`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listProposalInitialQuotation` · `GET /inquiries/{inquiryId}/initial-quotations`
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13"></a>

### 读取资源集合

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b) · [前端对接](tasks.md#implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e) · [HTTP 验收](tasks.md#implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee)
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13--24e4f15a00d97cdd59261a4cb9e5e270b06531483405d3986774f54c88b586ae"></a>

#### `read.context-wholesale-699913e541b4#get-3`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listProposalInitialQuotation` · `GET /inquiries/{inquiryId}/initial-quotations`
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655"></a>

## [读取资源集合](slices/cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655.json)

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f"></a>

### 读取资源集合

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **关联任务** [服务端](tasks.md#implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7) · [前端对接](tasks.md#implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe) · [HTTP 验收](tasks.md#implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f)
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f--3a8cd8d36f5710a58a52b5b60e8e1b9c7639dc16892494f875b792f5bb90ac83"></a>

#### `read.context-wholesale-699913e541b4#get-1`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listProposalFinalQuotation` · `GET /counter-inquiries/{inquiryId}/final-quotations`
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b"></a>

### 读取资源集合

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **关联任务** [服务端](tasks.md#implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7) · [前端对接](tasks.md#implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe) · [HTTP 验收](tasks.md#implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f)
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b--ff6bcd79bb4d9c40d34a64c7376fa8f16f9b3100361e963746d35268a6d80d2e"></a>

#### `read.context-wholesale-699913e541b4#get-2`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listProposalFinalQuotation` · `GET /counter-inquiries/{inquiryId}/final-quotations`
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d"></a>

## [读取资源详情](slices/cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d.json)

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431"></a>

### 读取资源详情

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff) · [前端对接](tasks.md#implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74) · [HTTP 验收](tasks.md#implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2)
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431--42f3afdd0fcaa379a8fc76ba90f392dda1cb99ead91e020886ab240426cac34f"></a>

#### `read.context-wholesale-699913e541b4#get-15`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}`
- **场景前置** `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba"></a>

### 读取资源详情

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [服务端](tasks.md#implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff) · [前端对接](tasks.md#implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74) · [HTTP 验收](tasks.md#implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2)
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba--dce86f65a51a38c53998de8a597726995689fb5da649bda466ddcbf33f5a6dfe"></a>

#### `read.context-wholesale-699913e541b4#get-16`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}`
- **场景前置** `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92"></a>

## [读取资源详情](slices/cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92.json)

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#received`
- **关联任务** [服务端](tasks.md#implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331) · [前端对接](tasks.md#implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f) · [HTTP 验收](tasks.md#implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477)
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13--b19dd1e8bcef376663348617898ca861c6726e523d5602e2baffeb7e510a37aa"></a>

#### `read.context-purchases-e021cafa7277#get-16`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}`
- **场景前置** `cart-checkout#received`
- **资源绑定** `receiptConfirmationId` 来自 `read_16_receiptConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#received`
- **关联任务** [服务端](tasks.md#implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331) · [前端对接](tasks.md#implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f) · [HTTP 验收](tasks.md#implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477)
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745--f2324c584b27b86330b936e896e5cc4e237922ab4c9ece6fa05f17e4a1e18b4d"></a>

#### `read.context-purchases-e021cafa7277#get-15`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}`
- **场景前置** `cart-checkout#received`
- **资源绑定** `receiptConfirmationId` 来自 `read_16_receiptConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b"></a>

## [读取资源详情](slices/cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b.json)

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973"></a>

### 读取资源详情

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter`
- **关联任务** [服务端](tasks.md#implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1) · [前端对接](tasks.md#implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9) · [HTTP 验收](tasks.md#implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c)
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973--8c4ce0c4ae036975ae60581c8708fd6133d96a89e0c9ccf9a576be9ea8c01d8b"></a>

#### `read.context-wholesale-699913e541b4#get-14`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}`
- **场景前置** `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c"></a>

### 读取资源详情

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#counter`
- **关联任务** [服务端](tasks.md#implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1) · [前端对接](tasks.md#implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9) · [HTTP 验收](tasks.md#implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c)
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c--8911e0aee0a460d3ec4839d7c8a1c7aaeb5e422f55bd74f0c00f27d25b79ec43"></a>

#### `read.context-wholesale-699913e541b4#get-13`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}`
- **场景前置** `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4"></a>

## [读取资源详情](slices/cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4.json)

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#receive`
- **关联任务** [服务端](tasks.md#implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d) · [前端对接](tasks.md#implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75) · [HTTP 验收](tasks.md#implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7)
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89--1ce9d8f4368ad7149c7b8328c455ba859eb81ab97ae5512fb0d78caed22bb351"></a>

#### `read.context-purchases-e021cafa7277#get-23`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}`
- **场景前置** `cart-checkout#receive`
- **资源绑定** `receiptRequestId` 来自 `cart-checkout_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive`
- **关联任务** [服务端](tasks.md#implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d) · [前端对接](tasks.md#implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75) · [HTTP 验收](tasks.md#implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7)
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75--f6e307852ed9389e6cc80f0a3742d417ba5f63c9def766070869501841ec7aa2"></a>

#### `read.context-purchases-e021cafa7277#get-24`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}`
- **场景前置** `cart-checkout#receive`
- **资源绑定** `receiptRequestId` 来自 `cart-checkout_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d"></a>

## [读取资源详情](slices/cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d.json)

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9"></a>

### 读取资源详情

- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e) · [前端对接](tasks.md#implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084) · [HTTP 验收](tasks.md#implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42)
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9--c1150a22411ebe9b87f93454205f1ca389b6538f0cef62a0df44daeb5e0a398d"></a>

#### `read.context-online-6bcd83a298c8#get-4`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `readProposalCart` · `GET /carts/{cartId}`
- **场景前置** `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `read_2_cartId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77"></a>

### 读取资源详情

- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e) · [前端对接](tasks.md#implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084) · [HTTP 验收](tasks.md#implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42)
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77--9ccc2141a8476dcbca9078066c9f6136a967628c064cd4266c56373761671d0f"></a>

#### `read.context-online-6bcd83a298c8#get-3`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `readProposalCart` · `GET /carts/{cartId}`
- **场景前置** `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `read_2_cartId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc"></a>

## [读取资源详情](slices/cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc.json)

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund`
- **关联任务** [服务端](tasks.md#implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0) · [前端对接](tasks.md#implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c) · [HTTP 验收](tasks.md#implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db)
- **成功结果** `9842b2e5-eaba-5f34-b864-95d82149f293` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a--0690e64cd0bc784be5d1bbe2dfbdaa2591eb80129a85450e1c2811d98835b721"></a>

#### `read.context-purchases-e33271286f0c#get-7`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}`
- **场景前置** `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refund`
- **关联任务** [服务端](tasks.md#implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0) · [前端对接](tasks.md#implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c) · [HTTP 验收](tasks.md#implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db)
- **成功结果** `9842b2e5-eaba-5f34-b864-95d82149f293` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89--4364fe3f353d98356a6686ee82de72471989c26973f53d9f1e72487c4608ee23"></a>

#### `read.context-purchases-e33271286f0c#get-8`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}`
- **场景前置** `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292"></a>

## [读取资源详情](slices/cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292.json)

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce) · [前端对接](tasks.md#implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704) · [HTTP 验收](tasks.md#implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881--4ca33eebc36afde3826dcb1d6912c80fc1f3dd17b0e49346c9406ac3090bb852"></a>

#### `read.context-purchases-e021cafa7277#get-19`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}`
- **场景前置** `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce) · [前端对接](tasks.md#implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704) · [HTTP 验收](tasks.md#implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a--fbaa2029ac7a70085bbbe9c74d2d09a912935ae4205b73c1034b95fea13fa722"></a>

#### `read.context-purchases-e021cafa7277#get-20`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}`
- **场景前置** `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1"></a>

## [读取资源详情](slices/cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1.json)

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#paid`
- **关联任务** [服务端](tasks.md#implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b) · [前端对接](tasks.md#implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2) · [HTTP 验收](tasks.md#implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f)
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e--97b38ad15833161c3d1032702d3e3798c6b06f6be40092af1ce20bef59bf0df7"></a>

#### `read.context-purchases-e021cafa7277#get-13`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}`
- **场景前置** `cart-checkout#paid`
- **资源绑定** `paymentConfirmationId` 来自 `read_8_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#paid`
- **关联任务** [服务端](tasks.md#implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b) · [前端对接](tasks.md#implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2) · [HTTP 验收](tasks.md#implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f)
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e--272b40fed64a3897380e9e9f2eb81fa43b28f3d66a4e207d6241e7dff8563c55"></a>

#### `read.context-purchases-e021cafa7277#get-14`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}`
- **场景前置** `cart-checkout#paid`
- **资源绑定** `paymentConfirmationId` 来自 `read_8_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2"></a>

## [读取资源详情](slices/cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2.json)

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb"></a>

### 读取资源详情

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#initial`
- **关联任务** [服务端](tasks.md#implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5) · [前端对接](tasks.md#implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3) · [HTTP 验收](tasks.md#implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef)
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb--f8a61047c8900290538f6d68207e6d6af8465d26c2fa033c4e693acdbf5f6fc7"></a>

#### `read.context-wholesale-699913e541b4#get-12`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}`
- **场景前置** `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695"></a>

### 读取资源详情

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial`
- **关联任务** [服务端](tasks.md#implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5) · [前端对接](tasks.md#implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3) · [HTTP 验收](tasks.md#implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef)
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695--3151294be41f64845a60113e27818fb102637e1e42f256275ee564183906dd7f"></a>

#### `read.context-wholesale-699913e541b4#get-11`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}`
- **场景前置** `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec"></a>

## [读取资源详情](slices/cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec.json)

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay`
- **关联任务** [服务端](tasks.md#implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08) · [前端对接](tasks.md#implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72) · [HTTP 验收](tasks.md#implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a)
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842--0ed595f62bca0b8d9822efda02a4b72b9004d3e699dcb65efa92993ba2c10585"></a>

#### `read.context-purchases-e021cafa7277#get-22`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}`
- **场景前置** `cart-checkout#pay`
- **资源绑定** `paymentRequestId` 来自 `cart-checkout_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#pay`
- **关联任务** [服务端](tasks.md#implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08) · [前端对接](tasks.md#implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72) · [HTTP 验收](tasks.md#implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a)
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59--4cc1c9693a3bcc997173dbbb45571a92f9a350d096a62d722d6956b19c291635"></a>

#### `read.context-purchases-e021cafa7277#get-21`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}`
- **场景前置** `cart-checkout#pay`
- **资源绑定** `paymentRequestId` 来自 `cart-checkout_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8"></a>

## [读取资源详情](slices/cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8.json)

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279"></a>

### 读取资源详情

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [服务端](tasks.md#implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538) · [前端对接](tasks.md#implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff) · [HTTP 验收](tasks.md#implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51)
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279--74ad379304f2f1d0a6869431878ffb5a45fa1079f9d1acbe9bc7c59d310e68e8"></a>

#### `read.context-wholesale-699913e541b4#get-9`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `read_7_finalQuotationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f"></a>

### 读取资源详情

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [服务端](tasks.md#implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538) · [前端对接](tasks.md#implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff) · [HTTP 验收](tasks.md#implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51)
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f--69fec309e78be11a46cce5f9514ec924a7aa4b3476a2055de17b2af0ed6dc437"></a>

#### `read.context-wholesale-699913e541b4#get-10`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `read_7_finalQuotationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83"></a>

## [读取资源详情](slices/cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83.json)

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sent`
- **关联任务** [服务端](tasks.md#implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98) · [前端对接](tasks.md#implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063) · [HTTP 验收](tasks.md#implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d)
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173--be1e84302b4e2538afc28d81de8e76dff9fc0a0ad4f5ecd6e201948e0ae22b7a"></a>

#### `read.context-purchases-e021cafa7277#get-18`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}`
- **场景前置** `cart-checkout#sent`
- **资源绑定** `shipmentConfirmationId` 来自 `read_12_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sent`
- **关联任务** [服务端](tasks.md#implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98) · [前端对接](tasks.md#implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063) · [HTTP 验收](tasks.md#implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d)
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0--8e489fc3758e055134c54cddf72d7e56f62e428049020b67a2fe8f6b6fd53b9f"></a>

#### `read.context-purchases-e021cafa7277#get-17`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}`
- **场景前置** `cart-checkout#sent`
- **资源绑定** `shipmentConfirmationId` 来自 `read_12_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc"></a>

## [读取资源详情](slices/cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc.json)

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refunded`
- **关联任务** [服务端](tasks.md#implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f) · [前端对接](tasks.md#implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b) · [HTTP 验收](tasks.md#implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071)
- **成功结果** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6--0b2afd213cf2d2c3a2ee14cd887ffd8a47393c35dd1120b8e44426148059f013"></a>

#### `read.context-purchases-e33271286f0c#get-6`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}`
- **场景前置** `overdue-refund#refunded`
- **资源绑定** `refundConfirmationId` 来自 `read_20_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refunded`
- **关联任务** [服务端](tasks.md#implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f) · [前端对接](tasks.md#implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b) · [HTTP 验收](tasks.md#implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071)
- **成功结果** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6--9810e435eb73e10c0e24044fa3aec5a316b19bc773b8a24bdcafb2a68a65f33b"></a>

#### `read.context-purchases-e33271286f0c#get-5`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}`
- **场景前置** `overdue-refund#refunded`
- **资源绑定** `refundConfirmationId` 来自 `read_20_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7"></a>

## [读取资源详情](slices/cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7.json)

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship`
- **关联任务** [服务端](tasks.md#implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88) · [前端对接](tasks.md#implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e) · [HTTP 验收](tasks.md#implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642)
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3--b09af4375d5b95b392c87fb0f56cbbf92c8a5c72b41816b7ad607f8e4a7066df"></a>

#### `read.context-purchases-e021cafa7277#get-25`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}`
- **场景前置** `cart-checkout#ship`
- **资源绑定** `shipmentRequestId` 来自 `cart-checkout_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#ship`
- **关联任务** [服务端](tasks.md#implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88) · [前端对接](tasks.md#implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e) · [HTTP 验收](tasks.md#implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642)
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0--fd81bcde6331754b098919b1c0be0934db9806c1c9469752e9043ed0fd26ecfa"></a>

#### `read.context-purchases-e021cafa7277#get-26`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}`
- **场景前置** `cart-checkout#ship`
- **资源绑定** `shipmentRequestId` 来自 `cart-checkout_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd"></a>

## [读取资源详情](slices/cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd.json)

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#received` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c) · [前端对接](tasks.md#implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285) · [HTTP 验收](tasks.md#implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844)
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2--2bbe9f9568b4866c72e58dc0955b69a94b572131904626a543c1baf4e513cb8c"></a>

#### `read.context-purchases-e021cafa7277#get-10`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.receiptConfirmationReceipt` · `GET /purchase-orders/{contractId}/receipt/confirmation`
- **场景前置** `cart-checkout#received` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#received` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c) · [前端对接](tasks.md#implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285) · [HTTP 验收](tasks.md#implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844)
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a--ae965e9b09e529d2c0e388f3759d71a7891ee0a5c65cab4abb8de4b0ddd76f41"></a>

#### `read.context-purchases-e021cafa7277#get-9`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.receiptConfirmationReceipt` · `GET /purchase-orders/{contractId}/receipt/confirmation`
- **场景前置** `cart-checkout#received` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974"></a>

## [读取资源详情](slices/cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974.json)

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436"></a>

### 读取资源详情

- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04) · [前端对接](tasks.md#implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e) · [HTTP 验收](tasks.md#implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436--73e549d51bf556bbca6be83208a782ad9705af359e55bb1b1812beda1a55f251"></a>

#### `read.context-online-e021cafa7277#get-1`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `read-from-proposal.cartContractPurchaseOrder` · `GET /carts/{cartId}/purchase-orders`
- **场景前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d"></a>

### 读取资源详情

- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **关联任务** [服务端](tasks.md#implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04) · [前端对接](tasks.md#implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e) · [HTTP 验收](tasks.md#implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d--998c99157799c1a2c62e37b9ee88cc45a16ab86e7da9a0c62e7a76414313dd10"></a>

#### `read.context-online-e021cafa7277#get-2`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `read-from-proposal.cartContractPurchaseOrder` · `GET /carts/{cartId}/purchase-orders`
- **场景前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a"></a>

## [读取资源详情](slices/cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a.json)

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **关联任务** [服务端](tasks.md#implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe) · [前端对接](tasks.md#implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec) · [HTTP 验收](tasks.md#implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c)
- **成功结果** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22--37ff2768f8eda5a0951a194fc63d4b368b93778bbe0940dfb89dc095efa9bed9"></a>

#### `read.context-purchases-e33271286f0c#get-2`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /refund-requests/{refundRequestId}/confirmation`
- **场景前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **关联任务** [服务端](tasks.md#implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe) · [前端对接](tasks.md#implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec) · [HTTP 验收](tasks.md#implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c)
- **成功结果** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2--1ec87bd8e5d1be701c0c8604f00f753e9422d1693d22cce434b00e244b52d877"></a>

#### `read.context-purchases-e33271286f0c#get-1`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /refund-requests/{refundRequestId}/confirmation`
- **场景前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8"></a>

## [读取资源详情](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#receive` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c) · [前端对接](tasks.md#implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938) · [HTTP 验收](tasks.md#implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c)
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c--c5280d20f14732ee59dbefa7223359e1276e07f68cec756341f5e8f21ee7a202"></a>

#### `read.context-purchases-e021cafa7277#get-3`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestReceipt` · `GET /purchase-orders/{contractId}/receipt`
- **场景前置** `cart-checkout#receive` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c) · [前端对接](tasks.md#implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938) · [HTTP 验收](tasks.md#implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c)
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2--b261765012bcf5502db18a3df203a651c2328d32e51c99b4041bae254201a0dc"></a>

#### `read.context-purchases-e021cafa7277#get-4`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestReceipt` · `GET /purchase-orders/{contractId}/receipt`
- **场景前置** `cart-checkout#receive` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6"></a>

## [读取资源详情](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a) · [前端对接](tasks.md#implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c) · [HTTP 验收](tasks.md#implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3)
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0--5c27bfea0709f24244e2caf9f1cbcc2e26f128e0ddddd61922d591a26859ba8b"></a>

#### `read.context-purchases-e021cafa7277#get-5`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestShipment` · `GET /purchase-orders/{contractId}/shipment`
- **场景前置** `cart-checkout#ship` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a) · [前端对接](tasks.md#implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c) · [HTTP 验收](tasks.md#implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3)
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183--429d2e0b44c08a2140bffda62b27fb047881cd665b8a0c160533407aed04c63c"></a>

#### `read.context-purchases-e021cafa7277#get-6`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestShipment` · `GET /purchase-orders/{contractId}/shipment`
- **场景前置** `cart-checkout#ship` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35"></a>

## [读取资源详情](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1) · [前端对接](tasks.md#implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee) · [HTTP 验收](tasks.md#implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf)
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458--51c35c8b6eaab629d101f40f2842b17b8074235295432599e5bf777cbfbfdee3"></a>

#### `read.context-purchases-e021cafa7277#get-2`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestPayment` · `GET /purchase-orders/{contractId}/payment`
- **场景前置** `cart-checkout#pay` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#pay` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1) · [前端对接](tasks.md#implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee) · [HTTP 验收](tasks.md#implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf)
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889--10e553eefe3357dfcfc292e84bb0889fd9355151c56f66e7beed95c6c08866ef"></a>

#### `read.context-purchases-e021cafa7277#get-1`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestPayment` · `GET /purchase-orders/{contractId}/payment`
- **场景前置** `cart-checkout#pay` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a"></a>

## [读取资源详情](slices/cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a.json)

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#paid` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5) · [前端对接](tasks.md#implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0) · [HTTP 验收](tasks.md#implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163)
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1--43403a6fc6b455eff3cd66ca08efd8654171ef5dc99d1a4a51e7a7134093330b"></a>

#### `read.context-purchases-e021cafa7277#get-7`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /purchase-orders/{contractId}/payment/confirmation`
- **场景前置** `cart-checkout#paid` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#paid` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5) · [前端对接](tasks.md#implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0) · [HTTP 验收](tasks.md#implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163)
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d--04d8fb7c3cca5cebef254e2954f1ceb9522e92e5ee6a73d2eaf00d6d175ce8be"></a>

#### `read.context-purchases-e021cafa7277#get-8`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /purchase-orders/{contractId}/payment/confirmation`
- **场景前置** `cart-checkout#paid` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61"></a>

## [读取资源详情](slices/cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61.json)

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24"></a>

### 读取资源详情

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [服务端](tasks.md#implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741) · [前端对接](tasks.md#implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd) · [HTTP 验收](tasks.md#implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24--15cda5826c4c99c335e6a55eb2e1623a37f7e1f9977cbc5e73ea8bbc3b4c8958"></a>

#### `read.context-wholesale-e33271286f0c#get-2`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `read-from-proposal.final-quotationContractPurchaseOrder` · `GET /final-quotations/{finalQuotationId}/purchase-orders`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2"></a>

### 读取资源详情

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [服务端](tasks.md#implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741) · [前端对接](tasks.md#implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd) · [HTTP 验收](tasks.md#implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff)
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2--5cd4e39872a4997ad5571aca12718d8222bca65b928a8e98ae74677f6d423fe0"></a>

#### `read.context-wholesale-e33271286f0c#get-1`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `read-from-proposal.final-quotationContractPurchaseOrder` · `GET /final-quotations/{finalQuotationId}/purchase-orders`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc"></a>

## [读取资源详情](slices/cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc.json)

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund` · `wholesale-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6) · [前端对接](tasks.md#implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6) · [HTTP 验收](tasks.md#implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e)
- **成功结果** `9842b2e5-eaba-5f34-b864-95d82149f293` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4--7765f5295326aa0ce8cad59f9de11bdc919cd605f3f877276b06f8bc065f6a0c"></a>

#### `read.context-purchases-e33271286f0c#get-3`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund` · `GET /purchase-orders/{contractId}/shipment/compensations/refund`
- **场景前置** `overdue-refund#refund` · `wholesale-order#sign`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refund` · `wholesale-order#sign`
- **关联任务** [服务端](tasks.md#implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6) · [前端对接](tasks.md#implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6) · [HTTP 验收](tasks.md#implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e)
- **成功结果** `9842b2e5-eaba-5f34-b864-95d82149f293` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50--f2b34acd8aa93a01476a69d907ddd8e9200214c4e6314ab30eb8998416cc42ac"></a>

#### `read.context-purchases-e33271286f0c#get-4`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund` · `GET /purchase-orders/{contractId}/shipment/compensations/refund`
- **场景前置** `overdue-refund#refund` · `wholesale-order#sign`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119"></a>

## [读取资源详情](slices/cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119.json)

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51"></a>

### 读取资源详情

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sent` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782) · [前端对接](tasks.md#implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e) · [HTTP 验收](tasks.md#implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a)
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51--82a629c8e3ed8ab68ac3701287fd534c659baa7901363bcc68ed17bcf6e6049f"></a>

#### `read.context-purchases-e021cafa7277#get-11`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /purchase-orders/{contractId}/shipment/confirmation`
- **场景前置** `cart-checkout#sent` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57"></a>

### 读取资源详情

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sent` · `cart-checkout#sign`
- **关联任务** [服务端](tasks.md#implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782) · [前端对接](tasks.md#implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e) · [HTTP 验收](tasks.md#implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a)
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57--91bf88ad0f7eac1dfbb0d6fa9a75fd477bea2892d052d26540f68fffdffeff31"></a>

#### `read.context-purchases-e021cafa7277#get-12`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /purchase-orders/{contractId}/shipment/confirmation`
- **场景前置** `cart-checkout#sent` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd"></a>

## [发起逾期退款请求](slices/cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd.json)

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2"></a>

### 申请退回货款

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6334f4e5e40b1f2fde5274fe1cab68ec42029922be323dbe47fed1043caec422) · [前端对接](tasks.md#implementation-task-9edb0f8a52b3887fd326fe42f7bcb76b26c0d80aac70530b858294ab5bbdc12a) · [HTTP 验收](tasks.md#implementation-task-96a4dee1d32fc0628c7d059bdd0311bfb9d4e3f2929960b535affc538424471c)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9842b2e5-eaba-5f34-b864-95d82149f293` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--60309fdf8c86c090431bcbaae863f1b5a63b650f01f28880014e9fe0b6e7b3b4"></a>

#### `overdue-refund#refund`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `$["started_at"]` = `"2026-04-05T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--14c9fbbd3020ac4bce1c470fcd6e7b8265359260a6c0d3ec36f1b3b74d604589"></a>

#### `read.context-purchases-e33271286f0c` / `overdue-refund#refund`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `$["started_at"]` = `"2026-04-05T09:00:00Z"`

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--a05bb3b1dee4bf056eb6743bb59da5b056b42d2151c3e4f337ecffb6299762a9"></a>

#### `read.context-wholesale-e33271286f0c` / `overdue-refund#refund`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `GET /refund-requests/{refundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `$["started_at"]` = `"2026-04-05T09:00:00Z"`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5"></a>

## [登记签收凭证](slices/cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5.json)

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea"></a>

### 确认收货

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#receive` · `wholesale-order#received#discover`
- **关联任务** [服务端](tasks.md#implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad) · [前端对接](tasks.md#implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4) · [HTTP 验收](tasks.md#implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea--1e812a0a0ad35e2e38919875bdbd685d6998a5cd8ff1b149c0e238287cd1258b"></a>

#### `wholesale-order#received`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation`
- **入口资格** 从 `wholesale-order#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `wholesale-order#receive` · `wholesale-order#received#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /receipt-confirmations/{receiptConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-72-65-63-65-69-76-65-64"`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f"></a>

### 确认收货

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **关联任务** [服务端](tasks.md#implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad) · [前端对接](tasks.md#implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4) · [HTTP 验收](tasks.md#implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `3768b04f-29a2-5e02-bd05-c8297ccec28b` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--cce57bfcd4dc71c3955078c90c5317d54da33c1831b24784959204251cfa069d"></a>

#### `cart-checkout#received`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /receipt-confirmations/{receiptConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--f2af17e63f696a8a9a344ec9b967f342dbf6f0253410753db0e97082735bd978"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#received`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /receipt-confirmations/{receiptConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--6222fd9f43ef58e9410c45a566bfc23e4d3bbb5f46678854cc88cb9171144c1a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#received`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /receipt-confirmations/{receiptConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f"></a>

## [登记支付货款凭证](slices/cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f.json)

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978"></a>

### 确认支付

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [前端对接](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [HTTP 验收](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--f18d276c297f013d586ae8f06c56582649eb404dd14cd67fff909e58fb48ded7"></a>

#### `overdue-refund` / `wholesale-order#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--cdac321319313093ad440a7119aacc28b62f80cb2c8a751822886150fb4c5d61"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--51a278411a93bcf12a87afed2233edee1e5f5e7c5fedcc2642da03fc056ed8d2"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa"></a>

### 确认支付

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [前端对接](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [HTTP 验收](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa--0c6f3843fd7ef80b17255d3c7c80d2702dc4cfd408accede5b26ec8df1464ed2"></a>

#### `wholesale-order#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e"></a>

### 确认支付

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [前端对接](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [HTTP 验收](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--2d8b80d27b1e4bf21cdb71999c8c27e98e357ebf361c422ca90ab7d8d610e8c8"></a>

#### `cart-checkout#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--923fe7a35dfe40a16b93661d7cb281098725f4d3743a9a9ceb04319bab425815"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--4bea6b153c3d288d56eda637e0cde59166dd640f6470cfdb2fa1b2c6f171440a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#paid`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `GET /payment-confirmations/{paymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e"></a>

## [登记发货凭证](slices/cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e.json)

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741"></a>

### 确认发货

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#ship` · `wholesale-order#sent#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97) · [前端对接](tasks.md#implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0) · [HTTP 验收](tasks.md#implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741--e116d50a70f6830ab6af7e24183f326318e83b275a4d8f911fcc512ba9ab01a1"></a>

#### `wholesale-order#sent`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation`
- **入口资格** 从 `wholesale-order#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `wholesale-order#ship` · `wholesale-order#sent#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-65-6e-74"`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1"></a>

### 确认发货

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97) · [前端对接](tasks.md#implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0) · [HTTP 验收](tasks.md#implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d39986b0-95c6-5834-807c-54ec6ef60ffd` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.deadline\_expired · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--94601761cf15fc5ede7d5f0d461d53349262c5c55c9a12e928b7c04b8e5ab773"></a>

#### `cart-checkout#sent`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--bc35a0b8ee39e8703bb5a2c6e514ec471f4bdb6a45c5e24557183086c5f54b10"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#sent`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--ed5ffba47c72b283418d537de408783212b3d66809447e97830c22c625a0509a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#sent`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `GET /shipment-confirmations/{shipmentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"`

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f"></a>

## [登记逾期退款凭证](slices/cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f.json)

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30"></a>

### 确认退款

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **关联任务** [服务端](tasks.md#implementation-task-0703260ff04b4e2e40eccc9706a5943c9f67b057b988cd0fa58ccc13fc00b7a6) · [前端对接](tasks.md#implementation-task-7cb4ac5de408469f03390cf75b2698bb31a27ac69b8c7eb2420ee312c5d08385) · [HTTP 验收](tasks.md#implementation-task-d4465cfd07848852657840f96fb46dab634250463a29696bab12688a4dbbfc4e)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--4e0946f91c9b92cabe4625027b2b9f5a5504dee0c4ca08845e64175b6d0925cc"></a>

#### `overdue-refund#refunded`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--ed254cf2f2dec4aaa7886d0d8f0cff4104323bb381113eac24bfa7d849b9b477"></a>

#### `read.context-purchases-e33271286f0c` / `overdue-refund#refunded`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"`

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--27aa25430c1d342c2f378c31bd9645f8e8b3066dbe8ac27a1578c9e9b356ff35"></a>

#### `read.context-wholesale-e33271286f0c` / `overdue-refund#refunded`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /refund-confirmations/{refundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19"></a>

## [发起首轮询价](slices/cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19.json)

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2"></a>

### 询问批量采购条件

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#tea`
- **关联任务** [服务端](tasks.md#implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685) · [前端对接](tasks.md#implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0) · [HTTP 验收](tasks.md#implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b)
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `sku_id` · `resource` · `id` · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2--1daaa30e6900ffe6113a45d10cea3a2769e9fc1ad4b17607c1f7f455676a0026"></a>

#### `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/quantity`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2--da65adb3e72ae580b6ca05940e0d039c8b4256ccf4cb00d8dffa2cf5a4c80668"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96"></a>

### 询问批量采购条件

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#tea`
- **关联任务** [服务端](tasks.md#implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685) · [前端对接](tasks.md#implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0) · [HTTP 验收](tasks.md#implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b)
- **输入责任** `quantity` · `user` · `int` · 必填
- **输入责任** `sku` · `user` · `id` · 必填
- **输入责任** `sku_id` · `resource` · `id` · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `129be43c-84c6-58d5-8472-bec9a0383c60` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--297ceeca585391ae8dbdc43d9e5b37ffd92459b9e09906de4476810f76f90fe0"></a>

#### `overdue-refund` / `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--61b827694151d915cea69df3f594d30ed315294f57f83ea11c56d5890794fbb2"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--76fe01298ce2d8d2919829426c3b6e5d76d0b4cf2a0811b3aa259af7a47e7ff8"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--d7ccd901da8770b1359a1a75c8b99fec9bde0acaf954d98597ecfac62672c21b"></a>

#### `wholesale-order` / `wholesale-order-wholesale#inquire`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries`
- **场景前置** `wholesale-order-wholesale#tea`
- **请求示例** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `GET /inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `$["quantity"]` = `50` · `$["sku"]` = `"tea"` · `$["sku_id"]` = `"tea"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db"></a>

## [提交还价单，回应首轮报价](slices/cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db.json)

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815"></a>

### 提出还价

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **关联任务** [服务端](tasks.md#implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464) · [前端对接](tasks.md#implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14) · [HTTP 验收](tasks.md#implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815--862657489abf20dd8b068b3f47891ecf3ac775ebc5988f1e6150c8a206884925"></a>

#### `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/unit_price_minor`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815--538e688e7e04168ce7ee8ed0d7cfba9cc9aaba1dd514e912eb858b113758b7fa"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8"></a>

### 提出还价

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **关联任务** [服务端](tasks.md#implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464) · [前端对接](tasks.md#implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14) · [HTTP 验收](tasks.md#implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `3b63de4b-407e-58f0-9fa3-2e898837437c` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--6f67007626a01b371fecc48015da04f517b5c4123e8009f2cfc383c54185a5b3"></a>

#### `overdue-refund` / `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--89e648200aba6938c1e3502a968ae87742bd94bc6f179e44986173cd4f9873a8"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `overdue-refund_capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--74b23b8417cfcc2133e73ad9b4671a9ffa74697919fd608c4414e79c513b7082"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `overdue-refund_capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--e624850c1fd171c20559603e0671a6630debbc8f87463783444cdcab60765d15"></a>

#### `wholesale-order` / `wholesale-order-wholesale#counter`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **请求示例** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `GET /counter-inquiries/{inquiryId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `900`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5"></a>

## [发起购物车组合报价](slices/cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5.json)

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9"></a>

### 核定组合价

- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **关联任务** [服务端](tasks.md#implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16) · [前端对接](tasks.md#implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2) · [HTTP 验收](tasks.md#implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683)
- **输入责任** `sku_ids` · `resource` · `list` · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `selected_skus` · `service` · `list` · 禁填 · service-value
- **输入责任** `basket_total_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--82491b4560da408426664b87738011020bc98d6fac097077f8c20b064a203571"></a>

#### `cart-checkout` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--f109fd7e46542bce0ab93f0df13cb96f4e70a3da891be0a1fc3ef51052c7979d"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--b6a54231408c23f422eb417185bacb965965cf773eaa8f6ff208dfb5d8be6fa9"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8"></a>

### 核定组合价

- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **关联任务** [服务端](tasks.md#implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16) · [前端对接](tasks.md#implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2) · [HTTP 验收](tasks.md#implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683)
- **输入责任** `sku_ids` · `resource` · `list` · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `selected_skus` · `service` · `list` · 禁填 · service-value
- **输入责任** `basket_total_minor` · `service` · `int` · 禁填 · service-value
- **成功结果** `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/sku_ids` · 停止当前操作

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--33a5fa8346ce33cbd120fba4c39f74806f8ea496d53e0043cfc79f2e471c2511"></a>

#### `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/sku_ids`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--c7b3b4e149b1a73a4c8f4d0ec71ce5536413d6c9b3aa599dcf8abd57d024c7c7"></a>

#### `read.catalog-products` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--775e3f7cbea6ea8ae9185a886f0d56fdfeac26cce14612f948ccc31942161072"></a>

#### `read.context-catalog-6bcd83a298c8` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--37bb0f5bb2162f0401bcd9ced3e076e80f5ef134d171da344c880272200e57af"></a>

#### `read.context-online-6bcd83a298c8` / `cart-checkout-online#cart`

- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **请求示例** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /carts/{cartId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `$["selected_skus"]` = `["tea","cup"]` · `$["sku_ids"]` = `["tea","cup"]` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596"></a>

## [提交首轮报价，回应首轮询价](slices/cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596.json)

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e"></a>

### 提交首轮报价

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **关联任务** [服务端](tasks.md#implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c) · [前端对接](tasks.md#implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b) · [HTTP 验收](tasks.md#implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--98b526a3ab0b11eaef66e33f9805fb99e655b10b0a3887582d32f5bf4e91d701"></a>

#### `overdue-refund` / `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--e3bb7787e847e0ad4fa3519f97c00214d30a81905d1d78793164e6d92184bfaa"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--40dc5b6c66ef1e30ba8c37761a926c337fb7bccfedc5ed2cedb782491b9d2a12"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--5933812ee5fead1fafd97f5d99cbf0ed228cd385acf74e335c2b84a3e071c2fc"></a>

#### `wholesale-order` / `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55"></a>

### 提交首轮报价

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **关联任务** [服务端](tasks.md#implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c) · [前端对接](tasks.md#implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b) · [HTTP 验收](tasks.md#implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `bc73858b-3167-5fbc-ac3b-826934247dd2` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55--b18d82b09956f65aa437bec423c8bd016eac8a8ca46b08badac06ee73e070a2e"></a>

#### `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/unit_price_minor`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55--b43dca4baeb2fa3c07b16bbe6bf077ff45db3bd28724b2723eca56fa64253b33"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#initial`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **请求示例** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `GET /initial-quotations/{initialQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `1100`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27"></a>

## [提交终版报价，回应还价单](slices/cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27.json)

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d"></a>

### 确认成交报价

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **关联任务** [服务端](tasks.md#implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a) · [前端对接](tasks.md#implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14) · [HTTP 验收](tasks.md#implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--d3389abb36f56c0383c9e6b404a38e86aa6dedbf263ea196d8aefab26c15cdca"></a>

#### `overdue-refund` / `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--ee3033ce1475df843fde222eecce478986852e036dabd1a631c74b2fa87892b0"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--bb3516ecaed22acde4a837ec41000609201f88366d85c15965a896efbf32c434"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--befb52957d76e489caf9ef68e498b0bf4449ab88ba368d93d51a522b0bb9dcf5"></a>

#### `wholesale-order` / `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848"></a>

### 确认成交报价

- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **关联任务** [服务端](tasks.md#implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a) · [前端对接](tasks.md#implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14) · [HTTP 验收](tasks.md#implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425)
- **输入责任** `unit_price_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `caed3679-0cee-53a5-a97b-08410f5abe32` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848--926122bb58f89dec4e8c663ad62097877984e8eb6b93d622a1bb07e51df081e9"></a>

#### `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/unit_price_minor`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848--bb895c4591a4a457f93ddb7d9f400a7e85a0c34fd41422559fd7f64fc800a54e"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#final`

- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **请求示例** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `GET /final-quotations/{finalQuotationId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53"></a>

## [发起签收请求，开启一个有截止时间的履约窗口](slices/cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53.json)

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56"></a>

### 请签收

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#sent`
- **关联任务** [服务端](tasks.md#implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172) · [前端对接](tasks.md#implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851) · [HTTP 验收](tasks.md#implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56--0af9995aec9acc058fa7c5cdfa8baa401bc669625d88ddf2c7e2a3dc68f4a1cd"></a>

#### `wholesale-order#receive`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt`
- **入口资格** 从 `wholesale-order#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#sent`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `GET /receipt-requests/{receiptRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-72-65-63-65-69-76-65"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023"></a>

### 请签收

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign` · `cart-checkout#sent`
- **关联任务** [服务端](tasks.md#implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172) · [前端对接](tasks.md#implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851) · [HTTP 验收](tasks.md#implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6a2fe91f-5d04-55bb-9639-48addee84653` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--ca9ad6a64ac024f37ff2ae121fe794e2f53ef682c00ce3e36dc249e4c1df534f"></a>

#### `cart-checkout#receive`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `GET /receipt-requests/{receiptRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--cb70141ac7b3bffe6c2f0f2e085f5684b854ecc8a8023d27d06ebaaac3237ffc"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#receive`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `GET /receipt-requests/{receiptRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--6b104482f8bd82116750e55a317ae62b603510ac55ee95ca667c5e429b048b35"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#receive`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `GET /receipt-requests/{receiptRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405"></a>

## [发起支付货款请求，开启一个有截止时间的履约窗口](slices/cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405.json)

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4"></a>

### 请支付

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **关联任务** [服务端](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [前端对接](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [HTTP 验收](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--ed4b58d0fe95efe62b0c0bea958bee21732fabe0b552733be4d9f2640f6daad3"></a>

#### `cart-checkout#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--796375e8e77d3c5d8e89fa77822e1e04c5262b1f244f837abc7e93d8f697e9df"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--61ba54c128683f58d12e1d92461d87d739c3520665b347a7ea0ab5f0c2cd6505"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487"></a>

### 请支付

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **关联任务** [服务端](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [前端对接](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [HTTP 验收](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487--4d6047dc0aa16bbaf0b55c385f4f93f2082978c950f44b8bdd1c1471f4e017b0"></a>

#### `wholesale-order#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53"></a>

### 请支付

- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **关联任务** [服务端](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [前端对接](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [HTTP 验收](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--4a123922a5fb819bd3c76e216927f67c2e3a2a9dc46252f4cd905a50e5496a12"></a>

#### `overdue-refund` / `wholesale-order#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--54181dc49fae06f1b7cc30d84da303c74070f4fb8bf60455cf53e6035699d9a7"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--20bb9128665b94aea6108b8dc4341639ce85d51c0d6c6f4f8ba2fe7f73cef66f"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#pay`

- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `GET /payment-requests/{paymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf"></a>

## [发起发货请求，开启一个有截止时间的履约窗口](slices/cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf.json)

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578"></a>

### 要求发货

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#sign` · `wholesale-order#paid`
- **关联任务** [服务端](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [前端对接](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [HTTP 验收](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--46cd0ab97ecaa68aead65faec85706480a2d37f0e12570c0b3979eb5b4ef9e75"></a>

#### `overdue-refund` / `wholesale-order#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--f7fc5b1eed40cf3aeb4b4b471f4a2e7f7b3d60dfd1004283bdafbbe83f7d2187"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--e2bbb7ad57879e2dab8ce709130f778f7a3003c03e7f581be286a2681d1881de"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62"></a>

### 要求发货

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sign` · `cart-checkout#paid`
- **关联任务** [服务端](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [前端对接](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [HTTP 验收](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--38489aafc54b0e36b6599b59e3aea945a744dd69da26115957b50ab6446fe202"></a>

#### `cart-checkout#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--6c0776864f5b73718ca9e2dfdcec2094fba275a5c7cd547f07c2d4a302d20aa3"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--49c86a2f0aff3a32843b25080056fc0b717371b7bf2f1da51bcd7a50dc2d81f3"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051"></a>

### 要求发货

- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#sign` · `wholesale-order#paid`
- **关联任务** [服务端](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [前端对接](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [HTTP 验收](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051--a182102fe4b5fc703db2fc84fe11a5a0ffcaf2d25d3d508e5c3e2a65265eeaae"></a>

#### `wholesale-order#ship`

- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `GET /shipment-requests/{shipmentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `$["started_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621"></a>

## [接受购物车组合报价并签署采购订单合同](slices/cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621.json)

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b"></a>

### 接受组合报价并签约

- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [前端对接](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [HTTP 验收](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **输入责任** `sku` · `user` · `id` · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 选填
- **输入责任** `selected_skus` · `user` · `list` · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--73b0c31a6a268833843a0f137c39a852252ca02caff28935c94ca7ed632b21d1"></a>

#### `cart-checkout#sign`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `capture_3_0`
- **请求示例** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `$["selected_skus"]` = `["tea","cup"]` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--e3b64a445fa8e1207390de1bfc071b1117c45b535d1d70f93c0bb152d2a68b4a"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#sign`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **请求示例** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `$["selected_skus"]` = `["tea","cup"]` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--23bea70ca5c504092e9c4a52bdafcafd04951dbc09703cec30f3ba8ff8d9a42b"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#sign`

- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **请求示例** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `$["selected_skus"]` = `["tea","cup"]` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013"></a>

### 接受终版报价并签约

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [前端对接](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [HTTP 验收](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **输入责任** `sku` · `user` · `id` · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 选填
- **输入责任** `selected_skus` · `user` · `list` · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013--3720d54437edc64b72f61c7beeebd9b6bc39912f5fbdbaeb3de13b183d861fe4"></a>

#### `wholesale-order#sign`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `capture_8_0`
- **请求示例** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `$["sku"]` = `"tea"` · `$["unit_price_minor"]` = `950`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db"></a>

### 接受终版报价并签约

- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **关联任务** [服务端](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [前端对接](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [HTTP 验收](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **输入责任** `sku` · `user` · `id` · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 选填
- **输入责任** `selected_skus` · `user` · `list` · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--bf51d3c78d5fbea4c648e5ad56409da6e2a8d1f53f4160c9a45c376b250841b1"></a>

#### `overdue-refund` / `wholesale-order#sign`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `capture_8_0`
- **请求示例** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `$["sku"]` = `"tea"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--31759774008746ce3b77f2c2031a694a8d11ba7fbeb69fcb1c3cca85b543ed8f"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#sign`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **请求示例** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `$["sku"]` = `"tea"` · `$["unit_price_minor"]` = `950`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--72cf70739ca6f14e8f9a78f17e70ee207a3c4628726e4bf8a9bd0c6723bd774e"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#sign`

- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **请求示例** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `GET /purchase-orders/{contractId}`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `$["sku"]` = `"tea"` · `$["unit_price_minor"]` = `950`

## 计划缺口

- Service discovery has no separate domain implementation.
