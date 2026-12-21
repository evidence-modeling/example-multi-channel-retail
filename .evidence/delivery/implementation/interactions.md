# 客户端交互

[研发任务](tasks.md) · [客户端验收](../../acceptance/interaction-acceptance.json) · [客户端绑定模板](../../acceptance/client-binding.example.json)

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343"></a>

## 首轮询价列表

能力卡 [`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`](slices/cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343.json)

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6"></a>

### listRfpInquiry

首轮询价列表

- **交互** `interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1`](tasks.md#implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1) · [`implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d`](tasks.md#implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d) · [`implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b`](tasks.md#implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b)
- **关联操作** `listRfpInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/6` · `implementation` `route.list.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`、`["interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`、`["interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`、`["interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`、`["interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`）
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service`

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6--cd22d93047b45fb040204e232222ad998b8d99412fceb0523234e710825fbebd"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-7`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-7`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listRfpInquiry` · `GET /inquiries` · `#/paths/~1inquiries/get`
- **场景前置** `wholesale-order-wholesale#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-7/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da"></a>

### listRfpInquiry

首轮询价列表

- **交互** `interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1`](tasks.md#implementation-task-2895b0f0aee0d2f438a9b1b8cae457144092e87e5b1018e40f6e8c4a29d105c1) · [`implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d`](tasks.md#implementation-task-a29417b7efc2d0aa2d5d882129de1841498f125ac69779da0ebd1cd0e3fdc70d) · [`implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b`](tasks.md#implementation-task-93f79662fd1ea967decbf94c4f2ffea82bf144f4a87b853a5e4086b0d810b86b)
- **关联操作** `listRfpInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/7` · `implementation` `route.list.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`、`["interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`、`["interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`、`["interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`） · `missing-source` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`、`["interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`）
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service`

<a id="cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343--interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da--ab90f82c622dd9278d259ca50e8a39c477e91038891e497adca49b9e8ae3b5e2"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-8`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-8`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listRfpInquiry` · `GET /inquiries` · `#/paths/~1inquiries/get`
- **场景前置** `wholesale-order-wholesale#inquire`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-8/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f"></a>

## 读取资源集合

能力卡 [`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`](slices/cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f.json)

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e"></a>

### listRfpCounterInquiry

读取资源集合

- **交互** `interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **关联任务** [`implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060`](tasks.md#implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060) · [`implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a`](tasks.md#implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a) · [`implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215`](tasks.md#implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215)
- **关联操作** `listRfpCounterInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/4` · `implementation` `route.list.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`、`["interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`） · `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`、`["interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`、`["interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`） · `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`、`["interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`）
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e--d51e7c01243f86d98bf8ba5fe051dcf2d6389666ce4ca9889296b6e77de01ea2"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-5`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-5`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listRfpCounterInquiry` · `GET /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/get`
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-5/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd"></a>

### listRfpCounterInquiry

读取资源集合

- **交互** `interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **关联任务** [`implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060`](tasks.md#implementation-task-7381d58feccaf10f9982dedd30ff2bcd178a9d6d0a038a98a553452931f4f060) · [`implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a`](tasks.md#implementation-task-9ad6947701d1c48d0c536826712f66c7debf5e209ae485a30f39d1a9528efd4a) · [`implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215`](tasks.md#implementation-task-bfba8a05a22c321b2c6c269217b7356f584abd86c7c77e499244a23d5efd3215)
- **关联操作** `listRfpCounterInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/5` · `implementation` `route.list.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/get`
- **任务缺口** `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`、`["interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`） · `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`、`["interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`、`["interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`） · `missing-source` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`、`["interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`）
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f--interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd--dc28238b1e9de62855cd79ea1e459f35a1ba09974ca853890e95aa2553a396c5"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-6`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-6`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listRfpCounterInquiry` · `GET /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/get`
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-6/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18"></a>

## 购物车组合报价列表

能力卡 [`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`](slices/cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18.json)

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e"></a>

### listProposalCart

购物车组合报价列表

- **交互** `interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`
- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [`implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426`](tasks.md#implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426) · [`implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7`](tasks.md#implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7) · [`implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a`](tasks.md#implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a)
- **关联操作** `listProposalCart`
- **来源** `story` `read.context-online-6bcd83a298c8` `#/steps/1` · `implementation` `route.list.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/get`
- **任务缺口** `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`、`["interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`） · `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`、`["interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`、`["interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`） · `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`、`["interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`）
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e--f6ebe6b9cc1f71e64233bbf61490dce6de6bc7246367842c1602d269efd9e862"></a>

#### `read.context-online-6bcd83a298c8` / `read.context-online-6bcd83a298c8#get-2`

- **故事步骤** `read.context-online-6bcd83a298c8` · `get-2`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `listProposalCart` · `GET /carts` · `#/paths/~1carts/get`
- **场景前置** `cart-checkout-online#cart`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-2/link/self` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7"></a>

### listProposalCart

购物车组合报价列表

- **交互** `interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`
- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [`implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426`](tasks.md#implementation-task-f4080e2c4c939fab1d71fa6ac38fbb06c57d127b7adfa88e9a5cbb10af5b5426) · [`implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7`](tasks.md#implementation-task-fb84805cf7ae92530729b59a80350244474fcefbae6a4580bd39b1f0b38ae6e7) · [`implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a`](tasks.md#implementation-task-f9b0773653f793bc959d3e76f5f2399cd39b2db724599e8365e0171b4a4f279a)
- **关联操作** `listProposalCart`
- **来源** `story` `read.context-online-6bcd83a298c8` `#/steps/0` · `implementation` `route.list.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/get`
- **任务缺口** `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`、`["interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`） · `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`、`["interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`、`["interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`） · `missing-source` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`、`["interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`）
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service`

<a id="cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18--interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7--f9bb3043839682e1234466cc97e684481d65efdce5fcf6108cea7826c7c495bb"></a>

#### `read.context-online-6bcd83a298c8` / `read.context-online-6bcd83a298c8#get-1`

- **故事步骤** `read.context-online-6bcd83a298c8` · `get-1`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `listProposalCart` · `GET /carts` · `#/paths/~1carts/get`
- **场景前置** `cart-checkout-online#cart`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-1/link/self` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b"></a>

## 读取资源集合

能力卡 [`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`](slices/cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b.json)

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222"></a>

### listProposalInitialQuotation

读取资源集合

- **交互** `interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b`](tasks.md#implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b) · [`implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e`](tasks.md#implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e) · [`implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee`](tasks.md#implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee)
- **关联操作** `listProposalInitialQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/3` · `implementation` `route.list.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/get`
- **任务缺口** `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`、`["interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`） · `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`、`["interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`、`["interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`） · `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`、`["interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`）
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222--ea426acbdbaf369d7d154b042ba7fa92cfb8e028d952dba6e11dd8fdcbb0f56f"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-4`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-4`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listProposalInitialQuotation` · `GET /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/get`
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-4/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13"></a>

### listProposalInitialQuotation

读取资源集合

- **交互** `interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b`](tasks.md#implementation-task-fbd679fbc121f2ca359ff362c34d8367d798b482845535da5766db845f9d556b) · [`implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e`](tasks.md#implementation-task-e78c757bfc395c4465dd63a29244191a509c137605345b5349557d2ce442855e) · [`implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee`](tasks.md#implementation-task-5483bc40c75b141e92585e6f514518348fb4a1edfb3b8d5fd5d66fdb02e728ee)
- **关联操作** `listProposalInitialQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/2` · `implementation` `route.list.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/get`
- **任务缺口** `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`、`["interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`） · `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`、`["interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`、`["interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`） · `missing-source` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`、`["interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`）
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b--interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13--24e4f15a00d97cdd59261a4cb9e5e270b06531483405d3986774f54c88b586ae"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-3`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-3`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listProposalInitialQuotation` · `GET /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/get`
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-3/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655"></a>

## 读取资源集合

能力卡 [`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`](slices/cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655.json)

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f"></a>

### listProposalFinalQuotation

读取资源集合

- **交互** `interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **关联任务** [`implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7`](tasks.md#implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7) · [`implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe`](tasks.md#implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe) · [`implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f`](tasks.md#implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f)
- **关联操作** `listProposalFinalQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/0` · `implementation` `route.list.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/get`
- **任务缺口** `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`、`["interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`） · `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`、`["interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`、`["interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`） · `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`、`["interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`）
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f--3a8cd8d36f5710a58a52b5b60e8e1b9c7639dc16892494f875b792f5bb90ac83"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-1`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-1`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `listProposalFinalQuotation` · `GET /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/get`
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-1/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b"></a>

### listProposalFinalQuotation

读取资源集合

- **交互** `interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **关联任务** [`implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7`](tasks.md#implementation-task-e67b0d2e8132ac4092786a09a0cb6bd07189a1fac9b9fbf363ac0a69340314c7) · [`implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe`](tasks.md#implementation-task-d9a440cbea5360b8ee4aeb82aa1887f7266e0b79e7cca68498c76f68b6f193fe) · [`implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f`](tasks.md#implementation-task-27b60314cb451739012266e931b5697fd7f046915685cde9d91af22b06d0839f)
- **关联操作** `listProposalFinalQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/1` · `implementation` `route.list.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/get`
- **任务缺口** `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`、`["interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`） · `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`、`["interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`、`["interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`） · `missing-source` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`、`["interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`）
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service`

<a id="cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655--interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b--ff6bcd79bb4d9c40d34a64c7376fa8f16f9b3100361e963746d35268a6d80d2e"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-2`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-2`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `listProposalFinalQuotation` · `GET /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/get`
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-2/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`](slices/cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d.json)

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431"></a>

### readRfpInquiry

读取资源详情

- **交互** `interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff`](tasks.md#implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff) · [`implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74`](tasks.md#implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74) · [`implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2`](tasks.md#implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2)
- **关联操作** `readRfpInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/14` · `implementation` `route.read.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`、`["interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`、`["interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`、`["interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`、`["interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`）
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431--42f3afdd0fcaa379a8fc76ba90f392dda1cb99ead91e020886ab240426cac34f"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-15`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-15`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **场景前置** `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-15/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-15/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-15/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba"></a>

### readRfpInquiry

读取资源详情

- **交互** `interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire`
- **关联任务** [`implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff`](tasks.md#implementation-task-e617f4819b93310b152d20e049d1209f08db7a314efa738fb5d7e2ed9f5359ff) · [`implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74`](tasks.md#implementation-task-3246827f781bb45c733df75ea195b66dba74f937f4278f476696d7a5ab9e4e74) · [`implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2`](tasks.md#implementation-task-2d7db69121d43b839b47c16b6eebb31105e159faea3771578ea15d46c4d314a2)
- **关联操作** `readRfpInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/15` · `implementation` `route.read.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`、`["interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`、`["interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`、`["interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`） · `missing-source` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`、`["interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`）
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service`

<a id="cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d--interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba--dce86f65a51a38c53998de8a597726995689fb5da649bda466ddcbf33f5a6dfe"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-16`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-16`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **场景前置** `wholesale-order-wholesale#inquire`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-16/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-16/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-16/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`](slices/cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92.json)

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13"></a>

### readConfirmationReceipt

读取资源详情

- **交互** `interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#received`
- **关联任务** [`implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331`](tasks.md#implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331) · [`implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f`](tasks.md#implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f) · [`implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477`](tasks.md#implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477)
- **关联操作** `readConfirmationReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/15` · `implementation` `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`、`["interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`） · `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`、`["interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`、`["interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`） · `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`、`["interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`）
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13--b19dd1e8bcef376663348617898ca861c6726e523d5602e2baffeb7e510a37aa"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-16`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-16`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **场景前置** `cart-checkout#received`
- **资源绑定** `receiptConfirmationId` 来自 `read_16_receiptConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-16/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-16/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-16/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745"></a>

### readConfirmationReceipt

读取资源详情

- **交互** `interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#received`
- **关联任务** [`implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331`](tasks.md#implementation-task-596e1546a30ea544e3e6c7f746780fec6d298145054f91386098421832fdb331) · [`implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f`](tasks.md#implementation-task-93cd318e85c01a367b2eda3094923d5df33cc0299061ad7397cbbe22b3c7ad6f) · [`implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477`](tasks.md#implementation-task-26d57322de4bbef6b7819d4d07e08d9e918eb72b1e82c2e92570e9aa51f4b477)
- **关联操作** `readConfirmationReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/14` · `implementation` `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`、`["interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`） · `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`、`["interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`、`["interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`） · `missing-source` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`、`["interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`）
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92--interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745--f2324c584b27b86330b936e896e5cc4e237922ab4c9ece6fa05f17e4a1e18b4d"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-15`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-15`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **场景前置** `cart-checkout#received`
- **资源绑定** `receiptConfirmationId` 来自 `read_16_receiptConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-15/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-15/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-15/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`](slices/cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b.json)

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973"></a>

### readRfpCounterInquiry

读取资源详情

- **交互** `interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter`
- **关联任务** [`implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1`](tasks.md#implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1) · [`implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9`](tasks.md#implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9) · [`implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c`](tasks.md#implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c)
- **关联操作** `readRfpCounterInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/13` · `implementation` `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`、`["interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`） · `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`、`["interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`、`["interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`） · `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`、`["interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`）
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973--8c4ce0c4ae036975ae60581c8708fd6133d96a89e0c9ccf9a576be9ea8c01d8b"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-14`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-14`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **场景前置** `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-14/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-14/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-14/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c"></a>

### readRfpCounterInquiry

读取资源详情

- **交互** `interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#counter`
- **关联任务** [`implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1`](tasks.md#implementation-task-7822a71729f5433a3654099c56c9230761012b7e102beebe1b09107055962dd1) · [`implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9`](tasks.md#implementation-task-72a690b2bebc84a4b64dd5477cee274587733bfdd8835d3b7275df3b8f26a9a9) · [`implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c`](tasks.md#implementation-task-3857d81b8bbc55dfcbd00627d3bede7f5000196cc0a5410eeee18b4ae06bc70c)
- **关联操作** `readRfpCounterInquiry`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/12` · `implementation` `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`、`["interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`） · `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`、`["interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`）
- **任务缺口** `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`、`["interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`） · `missing-source` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`、`["interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`）
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b--interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c--8911e0aee0a460d3ec4839d7c8a1c7aaeb5e422f55bd74f0c00f27d25b79ec43"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-13`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-13`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **场景前置** `wholesale-order-wholesale#counter`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-13/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-13/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-13/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`](slices/cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4.json)

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89"></a>

### readRequestReceipt

读取资源详情

- **交互** `interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#receive`
- **关联任务** [`implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d`](tasks.md#implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d) · [`implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75`](tasks.md#implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75) · [`implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7`](tasks.md#implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7)
- **关联操作** `readRequestReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/22` · `implementation` `route.read.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`、`["interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`） · `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`、`["interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`、`["interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`） · `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`、`["interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`）
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89--1ce9d8f4368ad7149c7b8328c455ba859eb81ab97ae5512fb0d78caed22bb351"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-23`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-23`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **场景前置** `cart-checkout#receive`
- **资源绑定** `receiptRequestId` 来自 `cart-checkout_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-23/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-23/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-23/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75"></a>

### readRequestReceipt

读取资源详情

- **交互** `interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive`
- **关联任务** [`implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d`](tasks.md#implementation-task-9b6e708661809b57f8cea090f01bc28fa597a56da0613fbeedeaeb48e944c82d) · [`implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75`](tasks.md#implementation-task-a6cc442a3496f630ee7947d7a44582823945ac1cd6504ed94303fe5ab0504e75) · [`implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7`](tasks.md#implementation-task-741acb206f32cf9f28f18e9b6b4ba30581c4eac53e75b8865f1bcff9ed0ad5f7)
- **关联操作** `readRequestReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/23` · `implementation` `route.read.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`、`["interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`） · `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`、`["interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`、`["interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`） · `missing-source` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`、`["interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`）
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service`

<a id="cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4--interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75--f6e307852ed9389e6cc80f0a3742d417ba5f63c9def766070869501841ec7aa2"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-24`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-24`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **场景前置** `cart-checkout#receive`
- **资源绑定** `receiptRequestId` 来自 `cart-checkout_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-24/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-24/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-24/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`](slices/cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d.json)

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9"></a>

### readProposalCart

读取资源详情

- **交互** `interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`
- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [`implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e`](tasks.md#implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e) · [`implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084`](tasks.md#implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084) · [`implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42`](tasks.md#implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42)
- **关联操作** `readProposalCart`
- **来源** `story` `read.context-online-6bcd83a298c8` `#/steps/3` · `implementation` `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts~1%7BcartId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`、`["interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`） · `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`、`["interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`、`["interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`） · `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`、`["interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`）
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9--c1150a22411ebe9b87f93454205f1ca389b6538f0cef62a0df44daeb5e0a398d"></a>

#### `read.context-online-6bcd83a298c8` / `read.context-online-6bcd83a298c8#get-4`

- **故事步骤** `read.context-online-6bcd83a298c8` · `get-4`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **场景前置** `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `read_2_cartId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-4/link/self` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-4/schema` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77"></a>

### readProposalCart

读取资源详情

- **交互** `interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`
- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#cart`
- **关联任务** [`implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e`](tasks.md#implementation-task-577776f84cd3351620c23a0752a562737310eeb5234408435c5c0eb06ac5da1e) · [`implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084`](tasks.md#implementation-task-59b32bcf5cdfce12d5ae0e387a49ea1e14152f8be4aabb2f5008da6b1d551084) · [`implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42`](tasks.md#implementation-task-941ab741d753d47ea114f8d8310ebe0f18bf1696f98394a808438e769b6edc42)
- **关联操作** `readProposalCart`
- **来源** `story` `read.context-online-6bcd83a298c8` `#/steps/2` · `implementation` `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts~1%7BcartId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`、`["interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`） · `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`、`["interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`、`["interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`） · `missing-source` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`、`["interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`）
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service`

<a id="cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d--interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77--9ccc2141a8476dcbca9078066c9f6136a967628c064cd4266c56373761671d0f"></a>

#### `read.context-online-6bcd83a298c8` / `read.context-online-6bcd83a298c8#get-3`

- **故事步骤** `read.context-online-6bcd83a298c8` · `get-3`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **场景前置** `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `read_2_cartId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-3/link/self` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-3/schema` · `read.context-online-6bcd83a298c8/read.context-online-6bcd83a298c8%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`](slices/cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc.json)

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a"></a>

### readRequestRefund

读取资源详情

- **交互** `interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund`
- **关联任务** [`implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0`](tasks.md#implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0) · [`implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c`](tasks.md#implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c) · [`implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db`](tasks.md#implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db)
- **关联操作** `readRequestRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/6` · `implementation` `route.read.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`、`["interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`） · `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`、`["interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`、`["interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`） · `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`、`["interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`）
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at` · 来源 `service`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a--0690e64cd0bc784be5d1bbe2dfbdaa2591eb80129a85450e1c2811d98835b721"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-7`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-7`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **场景前置** `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-7/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-7/schema` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89"></a>

### readRequestRefund

读取资源详情

- **交互** `interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refund`
- **关联任务** [`implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0`](tasks.md#implementation-task-c7b108ce7025e0cb21cb26a2dc0291a4bf04f9a8d2f8a94be18934b4c3dd9ca0) · [`implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c`](tasks.md#implementation-task-23f1dc18c65fb553cf99e43d081bd8f2bcf594c3fe60e81686dce9e3dd2c360c) · [`implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db`](tasks.md#implementation-task-fd3445998bad77fa56ab40578b21b4f5491dc45cf1df76a450772683832d55db)
- **关联操作** `readRequestRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/7` · `implementation` `route.read.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`、`["interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`） · `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`、`["interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`、`["interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`） · `missing-source` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`、`["interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`）
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at` · 来源 `service`

<a id="cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc--interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89--4364fe3f353d98356a6686ee82de72471989c26973f53d9f1e72487c4608ee23"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-8`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-8`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestRefund` · `GET /refund-requests/{refundRequestId}` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **场景前置** `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-8/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-8/schema` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`](slices/cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292.json)

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881"></a>

### readContractPurchaseOrder

读取资源详情

- **交互** `interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign`
- **关联任务** [`implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce`](tasks.md#implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce) · [`implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704`](tasks.md#implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704) · [`implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824`](tasks.md#implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824)
- **关联操作** `readContractPurchaseOrder`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/18` · `implementation` `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`、`["interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`） · `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`、`["interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`）
- **任务缺口** `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`、`["interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`） · `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`、`["interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881--4ca33eebc36afde3826dcb1d6912c80fc1f3dd17b0e49346c9406ac3090bb852"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-19`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-19`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **场景前置** `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-19/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-19/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-19/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a"></a>

### readContractPurchaseOrder

读取资源详情

- **交互** `interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sign`
- **关联任务** [`implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce`](tasks.md#implementation-task-f1e7ee7adb7a99b94a6ecba22afd9b35a150bf1ea1f8d1878fa15788707c89ce) · [`implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704`](tasks.md#implementation-task-d8cca9638df91f0c6012441d9da64a588d2fbce3b78ab2bda7aa3d24c84e5704) · [`implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824`](tasks.md#implementation-task-19d7ad973fe36960d8959daaacd7fe37d89ed69a2fa54252b289c0a10f655824)
- **关联操作** `readContractPurchaseOrder`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/19` · `implementation` `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`、`["interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`） · `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`、`["interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`）
- **任务缺口** `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`、`["interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`） · `missing-source` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`、`["interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292--interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a--fbaa2029ac7a70085bbbe9c74d2d09a912935ae4205b73c1034b95fea13fa722"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-20`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-20`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **场景前置** `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-20/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-20/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-20/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`](slices/cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1.json)

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e"></a>

### readConfirmationPayment

读取资源详情

- **交互** `interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#paid`
- **关联任务** [`implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b`](tasks.md#implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b) · [`implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2`](tasks.md#implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2) · [`implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f`](tasks.md#implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f)
- **关联操作** `readConfirmationPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/12` · `implementation` `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`、`["interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`、`["interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`、`["interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`、`["interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`）
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e--97b38ad15833161c3d1032702d3e3798c6b06f6be40092af1ce20bef59bf0df7"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-13`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-13`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **场景前置** `cart-checkout#paid`
- **资源绑定** `paymentConfirmationId` 来自 `read_8_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-13/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-13/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-13/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e"></a>

### readConfirmationPayment

读取资源详情

- **交互** `interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#paid`
- **关联任务** [`implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b`](tasks.md#implementation-task-05af8ee07668cff2468b8317bc3b1bdbc5f073bba53a57d8f030a6b1810aa82b) · [`implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2`](tasks.md#implementation-task-10412272f19a95b1fd7ad3e5b09bd7a6f26b9068a6f0346194070b4c345f7ae2) · [`implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f`](tasks.md#implementation-task-1da4b5a03105e28a505fb0dc78947e280b42fe8b207dce06b0f4d1b43c645d7f)
- **关联操作** `readConfirmationPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/13` · `implementation` `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`、`["interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`、`["interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`、`["interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`） · `missing-source` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`、`["interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`）
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1--interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e--272b40fed64a3897380e9e9f2eb81fa43b28f3d66a4e207d6241e7dff8563c55"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-14`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-14`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **场景前置** `cart-checkout#paid`
- **资源绑定** `paymentConfirmationId` 来自 `read_8_paymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-14/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-14/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-14/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`](slices/cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2.json)

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb"></a>

### readProposalInitialQuotation

读取资源详情

- **交互** `interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#initial`
- **关联任务** [`implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5`](tasks.md#implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5) · [`implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3`](tasks.md#implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3) · [`implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef`](tasks.md#implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef)
- **关联操作** `readProposalInitialQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/11` · `implementation` `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`、`["interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`） · `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`、`["interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`、`["interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`） · `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`、`["interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`）
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb--f8a61047c8900290538f6d68207e6d6af8465d26c2fa033c4e693acdbf5f6fc7"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-12`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-12`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **场景前置** `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-12/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-12/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-12/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695"></a>

### readProposalInitialQuotation

读取资源详情

- **交互** `interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial`
- **关联任务** [`implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5`](tasks.md#implementation-task-71325689dfd730df55c34064d12e88e275f7f0f39a3d78ced748b9e875340fe5) · [`implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3`](tasks.md#implementation-task-178467f71109ff020aa4b78838e42c9eb2c3ae2d82fe597445f0306101209cc3) · [`implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef`](tasks.md#implementation-task-41403131cae483607d7f0020bec0a824c132af884402ee47a0a80f11182877ef)
- **关联操作** `readProposalInitialQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/10` · `implementation` `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`、`["interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`） · `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`、`["interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`、`["interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`） · `missing-source` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`、`["interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`）
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2--interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695--3151294be41f64845a60113e27818fb102637e1e42f256275ee564183906dd7f"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-11`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-11`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **场景前置** `wholesale-order-wholesale#initial`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-11/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-11/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-11/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`](slices/cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec.json)

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842"></a>

### readRequestPayment

读取资源详情

- **交互** `interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay`
- **关联任务** [`implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08`](tasks.md#implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08) · [`implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72`](tasks.md#implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72) · [`implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a`](tasks.md#implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a)
- **关联操作** `readRequestPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/21` · `implementation` `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`、`["interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`、`["interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`、`["interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`、`["interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`）
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842--0ed595f62bca0b8d9822efda02a4b72b9004d3e699dcb65efa92993ba2c10585"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-22`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-22`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **场景前置** `cart-checkout#pay`
- **资源绑定** `paymentRequestId` 来自 `cart-checkout_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-22/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-22/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-22/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59"></a>

### readRequestPayment

读取资源详情

- **交互** `interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#pay`
- **关联任务** [`implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08`](tasks.md#implementation-task-d23ae8345e098084c18ae5315dcc71d5e3f6f6a6e49ac42902d1e632648bac08) · [`implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72`](tasks.md#implementation-task-be175e4d0d10c7ea0af435525371f74e1de690a53a66a09d83b8c6e5efd18e72) · [`implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a`](tasks.md#implementation-task-209f7091a94c2bf8b0f4b77a3d41ea07e9192598826f8e601c5cfe025051a69a)
- **关联操作** `readRequestPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/20` · `implementation` `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`、`["interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`、`["interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`、`["interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`） · `missing-source` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`、`["interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`）
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service`

<a id="cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec--interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59--4cc1c9693a3bcc997173dbbb45571a92f9a350d096a62d722d6956b19c291635"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-21`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-21`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **场景前置** `cart-checkout#pay`
- **资源绑定** `paymentRequestId` 来自 `cart-checkout_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-21/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-21/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-21/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`](slices/cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8.json)

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279"></a>

### readProposalFinalQuotation

读取资源详情

- **交互** `interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [`implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538`](tasks.md#implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538) · [`implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff`](tasks.md#implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff) · [`implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51`](tasks.md#implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51)
- **关联操作** `readProposalFinalQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/8` · `implementation` `route.read.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`、`["interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`） · `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`、`["interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`、`["interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`） · `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`、`["interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`）
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279--74ad379304f2f1d0a6869431878ffb5a45fa1079f9d1acbe9bc7c59d310e68e8"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-9`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-9`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `read_7_finalQuotationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-9/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-9/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-9/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f"></a>

### readProposalFinalQuotation

读取资源详情

- **交互** `interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [`implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538`](tasks.md#implementation-task-8a11ef77648b4388a46b88614cc2fd37a0a457d96c0764cc9ca6a47ea2681538) · [`implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff`](tasks.md#implementation-task-f501a60aa7604c9678a4d391cfefff615090934e4aae8127cdc1a7ea885f41ff) · [`implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51`](tasks.md#implementation-task-343e0110829ec1ec2dfb386f7feafcb597a2c1183fe4389759672aff690d0c51)
- **关联操作** `readProposalFinalQuotation`
- **来源** `story` `read.context-wholesale-699913e541b4` `#/steps/9` · `implementation` `route.read.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`、`["interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`） · `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`、`["interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`）
- **任务缺口** `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`、`["interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`） · `missing-source` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`、`["interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`）
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service`

<a id="cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8--interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f--69fec309e78be11a46cce5f9514ec924a7aa4b3476a2055de17b2af0ed6dc437"></a>

#### `read.context-wholesale-699913e541b4` / `read.context-wholesale-699913e541b4#get-10`

- **故事步骤** `read.context-wholesale-699913e541b4` · `get-10`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `read_7_finalQuotationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-10/link/self` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-10/schema` · `read.context-wholesale-699913e541b4/read.context-wholesale-699913e541b4%23get-10/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`](slices/cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83.json)

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173"></a>

### readConfirmationShipment

读取资源详情

- **交互** `interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sent`
- **关联任务** [`implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98`](tasks.md#implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98) · [`implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063`](tasks.md#implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063) · [`implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d`](tasks.md#implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d)
- **关联操作** `readConfirmationShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/17` · `implementation` `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`、`["interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`、`["interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`、`["interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`、`["interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`）
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173--be1e84302b4e2538afc28d81de8e76dff9fc0a0ad4f5ecd6e201948e0ae22b7a"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-18`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-18`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **场景前置** `cart-checkout#sent`
- **资源绑定** `shipmentConfirmationId` 来自 `read_12_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-18/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-18/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-18/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0"></a>

### readConfirmationShipment

读取资源详情

- **交互** `interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sent`
- **关联任务** [`implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98`](tasks.md#implementation-task-44cb957b0d4e8cd0a73096a4fe7f1ad2f36d1cea51f6f559d45ca9cca5442c98) · [`implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063`](tasks.md#implementation-task-d3c032bae125e842e645900a17a6a7b6ceee8d6bce7f6bf0d55ed27fd1bd9063) · [`implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d`](tasks.md#implementation-task-d10d41d8d0bb7fe9ac72155e7baf525a0dc252b089064d64a827e205e4f66e6d)
- **关联操作** `readConfirmationShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/16` · `implementation` `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`、`["interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`、`["interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`、`["interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`） · `missing-source` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`、`["interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`）
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83--interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0--8e489fc3758e055134c54cddf72d7e56f62e428049020b67a2fe8f6b6fd53b9f"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-17`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-17`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **场景前置** `cart-checkout#sent`
- **资源绑定** `shipmentConfirmationId` 来自 `read_12_shipmentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-17/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-17/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-17/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`](slices/cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc.json)

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6"></a>

### readConfirmationRefund

读取资源详情

- **交互** `interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refunded`
- **关联任务** [`implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f`](tasks.md#implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f) · [`implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b`](tasks.md#implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b) · [`implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071`](tasks.md#implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071)
- **关联操作** `readConfirmationRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/5` · `implementation` `route.read.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`、`["interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`） · `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`、`["interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`、`["interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`） · `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`、`["interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`）
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6--0b2afd213cf2d2c3a2ee14cd887ffd8a47393c35dd1120b8e44426148059f013"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-6`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-6`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}` · `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **场景前置** `overdue-refund#refunded`
- **资源绑定** `refundConfirmationId` 来自 `read_20_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-6/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-6/schema` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6"></a>

### readConfirmationRefund

读取资源详情

- **交互** `interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refunded`
- **关联任务** [`implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f`](tasks.md#implementation-task-9cb36a58a6fc70b5c4d6217e05ea61182c07a85ec06c239f36ce026963e24b7f) · [`implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b`](tasks.md#implementation-task-b022e6f5f1f0b5c2e1240c138f3ee3efe09e11ce9fe34273364aa751ca92f49b) · [`implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071`](tasks.md#implementation-task-43fd33b26b9666a24452b7431510e1edb6cddfa86e19c9dce241e13a80970071)
- **关联操作** `readConfirmationRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/4` · `implementation` `route.read.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`、`["interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`） · `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`、`["interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`）
- **任务缺口** `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`、`["interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`） · `missing-source` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`、`["interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`）
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc--interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6--9810e435eb73e10c0e24044fa3aec5a316b19bc773b8a24bdcafb2a68a65f33b"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-5`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-5`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}` · `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **场景前置** `overdue-refund#refunded`
- **资源绑定** `refundConfirmationId` 来自 `read_20_refundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-5/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-5/schema` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`](slices/cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7.json)

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3"></a>

### readRequestShipment

读取资源详情

- **交互** `interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship`
- **关联任务** [`implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88`](tasks.md#implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88) · [`implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e`](tasks.md#implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e) · [`implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642`](tasks.md#implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642)
- **关联操作** `readRequestShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/24` · `implementation` `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`、`["interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`、`["interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`、`["interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`、`["interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`）
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3--b09af4375d5b95b392c87fb0f56cbbf92c8a5c72b41816b7ad607f8e4a7066df"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-25`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-25`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **场景前置** `cart-checkout#ship`
- **资源绑定** `shipmentRequestId` 来自 `cart-checkout_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-25/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-25/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-25/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0"></a>

### readRequestShipment

读取资源详情

- **交互** `interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#ship`
- **关联任务** [`implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88`](tasks.md#implementation-task-c8033e674f3dc85e8e79a9f28aeedff7986cc98ea646af0d5749f2a5c6c79e88) · [`implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e`](tasks.md#implementation-task-04a9b2565daebeb6e24dd32e3565092697c722fde5fab8d7524f2326820d648e) · [`implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642`](tasks.md#implementation-task-14b761e64249de7df94b27664b0dc0bb57e30ff637dd46278ce11f6f47124642)
- **关联操作** `readRequestShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/25` · `implementation` `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`、`["interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`、`["interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`）
- **任务缺口** `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`、`["interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`） · `missing-source` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`、`["interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`）
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service`

<a id="cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7--interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0--fd81bcde6331754b098919b1c0be0934db9806c1c9469752e9043ed0fd26ecfa"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-26`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-26`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **场景前置** `cart-checkout#ship`
- **资源绑定** `shipmentRequestId` 来自 `cart-checkout_capture_11_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-26/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-26/schema` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-26/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`](slices/cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd.json)

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2"></a>

### read-from-request.receiptConfirmationReceipt

读取资源详情

- **交互** `interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#received` · `cart-checkout#sign`
- **关联任务** [`implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c`](tasks.md#implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c) · [`implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285`](tasks.md#implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285) · [`implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844`](tasks.md#implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844)
- **关联操作** `read-from-request.receiptConfirmationReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/9` · `implementation` `route.read-from-6a2fe91f-5d04-55bb-9639-48addee84653.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`、`["interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`） · `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`、`["interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`、`["interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`） · `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`、`["interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`）
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2--2bbe9f9568b4866c72e58dc0955b69a94b572131904626a543c1baf4e513cb8c"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-10`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-10`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.receiptConfirmationReceipt` · `GET /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/get`
- **场景前置** `cart-checkout#received` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-10/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-10/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a"></a>

### read-from-request.receiptConfirmationReceipt

读取资源详情

- **交互** `interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#received` · `cart-checkout#sign`
- **关联任务** [`implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c`](tasks.md#implementation-task-aedd4f64b2dbac34ddeb701ec48add416af9a51da40c11d5eaa861552884986c) · [`implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285`](tasks.md#implementation-task-08092a25fc2b3d6d6f2840029cb502ec79c23b5ebb7e1ce3a17dfb903e9e6285) · [`implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844`](tasks.md#implementation-task-cd27a20920418aade7c7dc420647b384a8f7ea3f408bd9681fc8f3a354d83844)
- **关联操作** `read-from-request.receiptConfirmationReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/8` · `implementation` `route.read-from-6a2fe91f-5d04-55bb-9639-48addee84653.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`、`["interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`） · `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`、`["interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`、`["interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`） · `missing-source` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`、`["interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`）
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd--interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a--ae965e9b09e529d2c0e388f3759d71a7891ee0a5c65cab4abb8de4b0ddd76f41"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-9`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-9`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.receiptConfirmationReceipt` · `GET /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/get`
- **场景前置** `cart-checkout#received` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-9/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-9/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`](slices/cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974.json)

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436"></a>

### read-from-proposal.cartContractPurchaseOrder

读取资源详情

- **交互** `interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`
- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **关联任务** [`implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04`](tasks.md#implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04) · [`implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e`](tasks.md#implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e) · [`implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2`](tasks.md#implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2)
- **关联操作** `read-from-proposal.cartContractPurchaseOrder`
- **来源** `story` `read.context-online-e021cafa7277` `#/steps/0` · `implementation` `route.read-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`、`["interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`、`["interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`、`["interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`、`["interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436--73e549d51bf556bbca6be83208a782ad9705af359e55bb1b1812beda1a55f251"></a>

#### `read.context-online-e021cafa7277` / `read.context-online-e021cafa7277#get-1`

- **故事步骤** `read.context-online-e021cafa7277` · `get-1`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `read-from-proposal.cartContractPurchaseOrder` · `GET /carts/{cartId}/purchase-orders` · `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/get`
- **场景前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-e021cafa7277/read.context-online-e021cafa7277%23get-1/link/self` · `read.context-online-e021cafa7277/read.context-online-e021cafa7277%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d"></a>

### read-from-proposal.cartContractPurchaseOrder

读取资源详情

- **交互** `interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`
- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **关联任务** [`implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04`](tasks.md#implementation-task-bf2d74acb578b9c6c826ab71ced62a2c02032e0d1320ee857defaffbdb50ea04) · [`implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e`](tasks.md#implementation-task-dce0ed45aba391ddebfc015f76a23bf284052a013c8d1b82bba128849f024d9e) · [`implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2`](tasks.md#implementation-task-12dcae6af46ae8319d8adfe13f3776e85bfa124d596825194153c594b8daafe2)
- **关联操作** `read-from-proposal.cartContractPurchaseOrder`
- **来源** `story` `read.context-online-e021cafa7277` `#/steps/1` · `implementation` `route.read-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`、`["interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`、`["interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`、`["interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`） · `missing-source` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`、`["interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974--interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d--998c99157799c1a2c62e37b9ee88cc45a16ab86e7da9a0c62e7a76414313dd10"></a>

#### `read.context-online-e021cafa7277` / `read.context-online-e021cafa7277#get-2`

- **故事步骤** `read.context-online-e021cafa7277` · `get-2`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `read-from-proposal.cartContractPurchaseOrder` · `GET /carts/{cartId}/purchase-orders` · `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/get`
- **场景前置** `cart-checkout#sign` · `cart-checkout-online#cart`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-online-e021cafa7277/read.context-online-e021cafa7277%23get-2/link/self` · `read.context-online-e021cafa7277/read.context-online-e021cafa7277%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`](slices/cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a.json)

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22"></a>

### read-from-request.refundConfirmationRefund

读取资源详情

- **交互** `interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **关联任务** [`implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe`](tasks.md#implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe) · [`implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec`](tasks.md#implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec) · [`implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c`](tasks.md#implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c)
- **关联操作** `read-from-request.refundConfirmationRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/1` · `implementation` `route.read-from-9842b2e5-eaba-5f34-b864-95d82149f293.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`、`["interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`、`["interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`、`["interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`、`["interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`）
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22--37ff2768f8eda5a0951a194fc63d4b368b93778bbe0940dfb89dc095efa9bed9"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-2`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-2`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /refund-requests/{refundRequestId}/confirmation` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/get`
- **场景前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-2/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2"></a>

### read-from-request.refundConfirmationRefund

读取资源详情

- **交互** `interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **关联任务** [`implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe`](tasks.md#implementation-task-2af7be00f42e39b8e7f624c9c8bbe98f1cec2c63c9e34221c195ac97720e9bbe) · [`implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec`](tasks.md#implementation-task-09188aa613cd02d439807b54fff2390817bfc2fbbc6ca48a3b88fb9f103d42ec) · [`implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c`](tasks.md#implementation-task-54db285d7669371df78c1db5dc9d975f0fae840351dc2b03ed96d6de23e7349c)
- **关联操作** `read-from-request.refundConfirmationRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/0` · `implementation` `route.read-from-9842b2e5-eaba-5f34-b864-95d82149f293.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`、`["interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`、`["interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`、`["interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`、`["interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`）
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · 来源 `service`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a--interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2--1ec87bd8e5d1be701c0c8604f00f753e9422d1693d22cce434b00e244b52d877"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-1`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-1`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.refundConfirmationRefund` · `GET /refund-requests/{refundRequestId}/confirmation` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/get`
- **场景前置** `overdue-refund#refunded` · `overdue-refund#refund`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-1/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c"></a>

### read-from-contract.purchase-orderRequestReceipt

读取资源详情

- **交互** `interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#receive` · `cart-checkout#sign`
- **关联任务** [`implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c`](tasks.md#implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c) · [`implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938`](tasks.md#implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938) · [`implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c`](tasks.md#implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c)
- **关联操作** `read-from-contract.purchase-orderRequestReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/2` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`、`["interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`、`["interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`、`["interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`、`["interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`）
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c--c5280d20f14732ee59dbefa7223359e1276e07f68cec756341f5e8f21ee7a202"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-3`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-3`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestReceipt` · `GET /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/get`
- **场景前置** `cart-checkout#receive` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-3/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2"></a>

### read-from-contract.purchase-orderRequestReceipt

读取资源详情

- **交互** `interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive` · `cart-checkout#sign`
- **关联任务** [`implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c`](tasks.md#implementation-task-eb49b8de0deecdbe87b1c67c251418838c74e55b6195a156378fa6bf70d72d0c) · [`implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938`](tasks.md#implementation-task-674c90311c12a46b725fac78dbe9bfbd0a5e6d6bd626ae3dd3ce2b0793b94938) · [`implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c`](tasks.md#implementation-task-7b5d17c8931dcf5a0d3827a5304af932f52372d7e8d2cbef4783c90291e4b00c)
- **关联操作** `read-from-contract.purchase-orderRequestReceipt`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/3` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`、`["interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`、`["interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`、`["interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`、`["interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`）
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8--interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2--b261765012bcf5502db18a3df203a651c2328d32e51c99b4041bae254201a0dc"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-4`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-4`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestReceipt` · `GET /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/get`
- **场景前置** `cart-checkout#receive` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-4/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0"></a>

### read-from-contract.purchase-orderRequestShipment

读取资源详情

- **交互** `interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sign`
- **关联任务** [`implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a`](tasks.md#implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a) · [`implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c`](tasks.md#implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c) · [`implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3`](tasks.md#implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3)
- **关联操作** `read-from-contract.purchase-orderRequestShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/4` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`、`["interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`、`["interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`、`["interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`、`["interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`）
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0--5c27bfea0709f24244e2caf9f1cbcc2e26f128e0ddddd61922d591a26859ba8b"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-5`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-5`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestShipment` · `GET /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/get`
- **场景前置** `cart-checkout#ship` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-5/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-5/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183"></a>

### read-from-contract.purchase-orderRequestShipment

读取资源详情

- **交互** `interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sign`
- **关联任务** [`implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a`](tasks.md#implementation-task-78811e6b50337a70b2168f6ad7277d09fe94fbbc91025e63b14a811d4e561f5a) · [`implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c`](tasks.md#implementation-task-5b1e0656c5c3bf642a70a1d31f499ad164dd61b63d1a55c788a63973d4d0264c) · [`implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3`](tasks.md#implementation-task-6a6aadec8a2cda37460f0b39aac64be8c91253d409cd242707a06cd12fc3f2d3)
- **关联操作** `read-from-contract.purchase-orderRequestShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/5` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`、`["interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`、`["interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`、`["interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`、`["interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`）
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6--interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183--429d2e0b44c08a2140bffda62b27fb047881cd665b8a0c160533407aed04c63c"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-6`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-6`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestShipment` · `GET /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/get`
- **场景前置** `cart-checkout#ship` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-6/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-6/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`](slices/cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35.json)

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458"></a>

### read-from-contract.purchase-orderRequestPayment

读取资源详情

- **交互** `interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay` · `cart-checkout#sign`
- **关联任务** [`implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1`](tasks.md#implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1) · [`implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee`](tasks.md#implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee) · [`implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf`](tasks.md#implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf)
- **关联操作** `read-from-contract.purchase-orderRequestPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/1` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`、`["interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`、`["interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`、`["interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`、`["interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`）
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458--51c35c8b6eaab629d101f40f2842b17b8074235295432599e5bf777cbfbfdee3"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-2`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-2`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-contract.purchase-orderRequestPayment` · `GET /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/get`
- **场景前置** `cart-checkout#pay` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-2/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889"></a>

### read-from-contract.purchase-orderRequestPayment

读取资源详情

- **交互** `interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#pay` · `cart-checkout#sign`
- **关联任务** [`implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1`](tasks.md#implementation-task-2c60a76722bdb7bbf3b1d8ff3708acc233dccf3fb5ee6229dce6872e9f37ece1) · [`implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee`](tasks.md#implementation-task-072c94e898845d6b1a0f8aa029a611806b87d4f33286b0fa328c7bc9efbbafee) · [`implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf`](tasks.md#implementation-task-f44f2efbb1f5b831a82041ca6ba6b8992be7b9e1dd63a199884e2cbca524b5bf)
- **关联操作** `read-from-contract.purchase-orderRequestPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/0` · `implementation` `route.read-from-9eb1434d-9d8d-5b54-8fb7-931fe424b16c.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/get`
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`、`["interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`、`["interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`、`["interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`） · `missing-source` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`、`["interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`）
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35--interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889--10e553eefe3357dfcfc292e84bb0889fd9355151c56f66e7beed95c6c08866ef"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-1`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-1`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-contract.purchase-orderRequestPayment` · `GET /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/get`
- **场景前置** `cart-checkout#pay` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-1/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`](slices/cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a.json)

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1"></a>

### read-from-request.paymentConfirmationPayment

读取资源详情

- **交互** `interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#paid` · `cart-checkout#sign`
- **关联任务** [`implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5`](tasks.md#implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5) · [`implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0`](tasks.md#implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0) · [`implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163`](tasks.md#implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163)
- **关联操作** `read-from-request.paymentConfirmationPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/6` · `implementation` `route.read-from-c9ffb4af-49c8-5844-9ab2-7b73994fd8af.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`、`["interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`、`["interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`、`["interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`、`["interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`）
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1--43403a6fc6b455eff3cd66ca08efd8654171ef5dc99d1a4a51e7a7134093330b"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-7`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-7`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **场景前置** `cart-checkout#paid` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-7/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-7/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d"></a>

### read-from-request.paymentConfirmationPayment

读取资源详情

- **交互** `interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#paid` · `cart-checkout#sign`
- **关联任务** [`implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5`](tasks.md#implementation-task-067b3c82c8b66326977aba81125cbffbe4869b8a7826a218171b499e1c3c28f5) · [`implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0`](tasks.md#implementation-task-59da8b66bc0c6ab47283527d5cf4161f38f33df6d41561870f04a6053abc9ea0) · [`implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163`](tasks.md#implementation-task-9d73ba2fcf5843c5325088307c5c74663a301e1f15a2788bb321de3348677163)
- **关联操作** `read-from-request.paymentConfirmationPayment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/7` · `implementation` `route.read-from-c9ffb4af-49c8-5844-9ab2-7b73994fd8af.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`、`["interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`、`["interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`、`["interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`） · `missing-source` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`、`["interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`）
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a--interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d--04d8fb7c3cca5cebef254e2954f1ceb9522e92e5ee6a73d2eaf00d6d175ce8be"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-8`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-8`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.paymentConfirmationPayment` · `GET /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/get`
- **场景前置** `cart-checkout#paid` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-8/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-8/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`](slices/cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61.json)

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24"></a>

### read-from-proposal.final-quotationContractPurchaseOrder

读取资源详情

- **交互** `interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [`implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741`](tasks.md#implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741) · [`implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd`](tasks.md#implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd) · [`implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff`](tasks.md#implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff)
- **关联操作** `read-from-proposal.final-quotationContractPurchaseOrder`
- **来源** `story` `read.context-wholesale-e33271286f0c` `#/steps/1` · `implementation` `route.read-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`、`["interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`、`["interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`、`["interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`、`["interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24--15cda5826c4c99c335e6a55eb2e1623a37f7e1f9977cbc5e73ea8bbc3b4c8958"></a>

#### `read.context-wholesale-e33271286f0c` / `read.context-wholesale-e33271286f0c#get-2`

- **故事步骤** `read.context-wholesale-e33271286f0c` · `get-2`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `read-from-proposal.final-quotationContractPurchaseOrder` · `GET /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/get`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/read.context-wholesale-e33271286f0c%23get-2/link/self` · `read.context-wholesale-e33271286f0c/read.context-wholesale-e33271286f0c%23get-2/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2"></a>

### read-from-proposal.final-quotationContractPurchaseOrder

读取资源详情

- **交互** `interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final`
- **关联任务** [`implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741`](tasks.md#implementation-task-beeefc57f515842bc7cfbbdf82f99146fe7dbd466d012d2a8e014350c4404741) · [`implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd`](tasks.md#implementation-task-219b9b2c985e65679a1b1d73e7a83ea870734104f3db60ae627ef885426939fd) · [`implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff`](tasks.md#implementation-task-efc3e093038d7c695ceb5802dff1012631da50c4b9b43e8e2bdef7a5b534deff)
- **关联操作** `read-from-proposal.final-quotationContractPurchaseOrder`
- **来源** `story` `read.context-wholesale-e33271286f0c` `#/steps/0` · `implementation` `route.read-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/get`
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`、`["interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`、`["interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`、`["interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`） · `missing-source` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`、`["interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`）
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service`

<a id="cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61--interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2--5cd4e39872a4997ad5571aca12718d8222bca65b928a8e98ae74677f6d423fe0"></a>

#### `read.context-wholesale-e33271286f0c` / `read.context-wholesale-e33271286f0c#get-1`

- **故事步骤** `read.context-wholesale-e33271286f0c` · `get-1`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `read-from-proposal.final-quotationContractPurchaseOrder` · `GET /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/get`
- **场景前置** `wholesale-order-wholesale#final`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/read.context-wholesale-e33271286f0c%23get-1/link/self` · `read.context-wholesale-e33271286f0c/read.context-wholesale-e33271286f0c%23get-1/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`](slices/cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc.json)

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4"></a>

### read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund

读取资源详情

- **交互** `interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund` · `wholesale-order#sign`
- **关联任务** [`implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6`](tasks.md#implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6) · [`implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6`](tasks.md#implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6) · [`implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e`](tasks.md#implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e)
- **关联操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/2` · `implementation` `route.read-from-e8b2ae2b-b0e5-5efa-8267-de912f8c796c-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`、`["interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`） · `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`、`["interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`、`["interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`） · `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`、`["interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`）
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4--7765f5295326aa0ce8cad59f9de11bdc919cd605f3f877276b06f8bc065f6a0c"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-3`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-3`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund` · `GET /purchase-orders/{contractId}/shipment/compensations/refund` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/get`
- **场景前置** `overdue-refund#refund` · `wholesale-order#sign`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-3/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-3/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50"></a>

### read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund

读取资源详情

- **交互** `interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `overdue-refund#refund` · `wholesale-order#sign`
- **关联任务** [`implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6`](tasks.md#implementation-task-6085f77d855bf0f1dd20ce1976b06a5567216681c7218e6faea7ba3ad61412a6) · [`implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6`](tasks.md#implementation-task-97c3df3b54cfb1bbc6261d02b410e6515b7a8e99c7977d0c279323e5b524dfc6) · [`implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e`](tasks.md#implementation-task-3f3ada9c9865b215d3a8e742043b8793147a75eadf1ebd220d70bf15d2e0814e)
- **关联操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund`
- **来源** `story` `read.context-purchases-e33271286f0c` `#/steps/3` · `implementation` `route.read-from-e8b2ae2b-b0e5-5efa-8267-de912f8c796c-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`、`["interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`） · `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`、`["interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`、`["interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`） · `missing-source` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`、`["interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`）
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · 来源 `service`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at` · 来源 `service`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc--interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50--f2b34acd8aa93a01476a69d907ddd8e9200214c4e6314ab30eb8998416cc42ac"></a>

#### `read.context-purchases-e33271286f0c` / `read.context-purchases-e33271286f0c#get-4`

- **故事步骤** `read.context-purchases-e33271286f0c` · `get-4`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund` · `GET /purchase-orders/{contractId}/shipment/compensations/refund` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/get`
- **场景前置** `overdue-refund#refund` · `wholesale-order#sign`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **HTTP 义务** `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-4/link/self` · `read.context-purchases-e33271286f0c/read.context-purchases-e33271286f0c%23get-4/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119"></a>

## 读取资源详情

能力卡 [`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`](slices/cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119.json)

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51"></a>

### read-from-request.shipmentConfirmationShipment

读取资源详情

- **交互** `interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sent` · `cart-checkout#sign`
- **关联任务** [`implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782`](tasks.md#implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782) · [`implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e`](tasks.md#implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e) · [`implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a`](tasks.md#implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a)
- **关联操作** `read-from-request.shipmentConfirmationShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/10` · `implementation` `route.read-from-e8b2ae2b-b0e5-5efa-8267-de912f8c796c.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`、`["interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`、`["interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`、`["interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`、`["interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`）
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51--82a629c8e3ed8ab68ac3701287fd534c659baa7901363bcc68ed17bcf6e6049f"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-11`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-11`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **场景前置** `cart-checkout#sent` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-11/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-11/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57"></a>

### read-from-request.shipmentConfirmationShipment

读取资源详情

- **交互** `interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sent` · `cart-checkout#sign`
- **关联任务** [`implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782`](tasks.md#implementation-task-c160a4f120a2d435d1a8c4a2b666b384da24ecbeecbfe14c81b6532b5e65d782) · [`implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e`](tasks.md#implementation-task-cf1ed72071466ccb8c2e0733d904c4a7e618b190c9148dcfc69cf26a9a1a440e) · [`implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a`](tasks.md#implementation-task-779eee86ced084158ffef129db52658c498ad5a8215675c8214e9f9ae2ed435a)
- **关联操作** `read-from-request.shipmentConfirmationShipment`
- **来源** `story` `read.context-purchases-e021cafa7277` `#/steps/11` · `implementation` `route.read-from-e8b2ae2b-b0e5-5efa-8267-de912f8c796c.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`、`["interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`、`["interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`）
- **任务缺口** `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`、`["interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`） · `missing-source` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`、`["interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`）
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service`

<a id="cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119--interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57--91bf88ad0f7eac1dfbb0d6fa9a75fd477bea2892d052d26540f68fffdffeff31"></a>

#### `read.context-purchases-e021cafa7277` / `read.context-purchases-e021cafa7277#get-12`

- **故事步骤** `read.context-purchases-e021cafa7277` · `get-12`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `read-from-request.shipmentConfirmationShipment` · `GET /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/get`
- **场景前置** `cart-checkout#sent` · `cart-checkout#sign`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **HTTP 义务** `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-12/link/self` · `read.context-purchases-e021cafa7277/read.context-purchases-e021cafa7277%23get-12/status`
- **客户端验收** 该实例没有可执行的客户端场景，界面观察仍可按关联缺口确认。

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd"></a>

## 发起逾期退款请求

能力卡 [`cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd`](slices/cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd.json)

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2"></a>

### branch-relation.request.refund-request.shipmentRequestRefund

申请退回货款

- **交互** `interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **关联任务** [`implementation-task-6334f4e5e40b1f2fde5274fe1cab68ec42029922be323dbe47fed1043caec422`](tasks.md#implementation-task-6334f4e5e40b1f2fde5274fe1cab68ec42029922be323dbe47fed1043caec422) · [`implementation-task-9edb0f8a52b3887fd326fe42f7bcb76b26c0d80aac70530b858294ab5bbdc12a`](tasks.md#implementation-task-9edb0f8a52b3887fd326fe42f7bcb76b26c0d80aac70530b858294ab5bbdc12a) · [`implementation-task-96a4dee1d32fc0628c7d059bdd0311bfb9d4e3f2929960b535affc538424471c`](tasks.md#implementation-task-96a4dee1d32fc0628c7d059bdd0311bfb9d4e3f2929960b535affc538424471c)
- **关联操作** `branch-relation.request.refund-request.shipmentRequestRefund`
- **来源** `story` `overdue-refund` `#/steps/0` · `implementation` `route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post` · `acceptance` `["overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated","overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refund__state-duplicate-singleton","overdue-refund__neg__refund__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293` · 来源 `service` · 详情读取 `route.read.9842b2e5-eaba-5f34-b864-95d82149f293`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.id` · 来源 `service` · 详情读取 `route.read.9842b2e5-eaba-5f34-b864-95d82149f293`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.started_at` · 来源 `service` · 详情读取 `route.read.9842b2e5-eaba-5f34-b864-95d82149f293`
- **结果** `accepted` · `9842b2e5-eaba-5f34-b864-95d82149f293.expired_at` · 来源 `service` · 详情读取 `route.read.9842b2e5-eaba-5f34-b864-95d82149f293`
- **失败与恢复** `authorization` · `["overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated","overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["overdue-refund__neg__refund__state-duplicate-singleton","overdue-refund__neg__refund__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--60309fdf8c86c090431bcbaae863f1b5a63b650f01f28880014e9fe0b6e7b3b4"></a>

#### `overdue-refund` / `overdue-refund#refund`

- **故事步骤** `overdue-refund` · `refund`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `readRequestRefund` · `GET /refund-requests/{refundRequestId}` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `derived` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `service-id` · `$["started_at"]` = `"2026-04-05T09:00:00Z"` · `service-time`
- **HTTP 义务** `overdue-refund/overdue-refund%23refund/identity` · `overdue-refund/overdue-refund%23refund/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/overdue-refund%23refund/json-equal/%24%5B%22id%22%5D` · `overdue-refund/overdue-refund%23refund/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/overdue-refund%23refund/link/curies` · `overdue-refund/overdue-refund%23refund/link/ev%3Abreached-request` · `overdue-refund/overdue-refund%23refund/link/ev%3Aconfirm-refund` · `overdue-refund/overdue-refund%23refund/link/ev%3Acontract` · `overdue-refund/overdue-refund%23refund/link/self` · `overdue-refund/overdue-refund%23refund/location` · `overdue-refund/overdue-refund%23refund/schema` · `overdue-refund/overdue-refund%23refund/status`
- **客户端验收场景** `["interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2","overdue-refund","overdue-refund#refund"]` · `story` `overdue-refund` `#/steps/0` · `implementation` `route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post` · `acceptance` `["overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated","overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refund__state-duplicate-singleton","overdue-refund__neg__refund__state-duplicate-singleton#reject"]` · `acceptance` `["overdue-refund","overdue-refund#refund"]`
- **验收步骤** 执行 `branch-relation.request.refund-request.shipmentRequestRefund` → 观察 `client-obligation-e07b41802d858836567c85f4eeef8253720f9a13f0aaf81f7f56232629b8f8aa`
- **停止条件** `9842b2e5-eaba-5f34-b864-95d82149f293`
- **客户端义务** `client-obligation-e07b41802d858836567c85f4eeef8253720f9a13f0aaf81f7f56232629b8f8aa` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `branch-relation.request.refund-request.shipmentRequestRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/overdue-refund%23refund/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--14c9fbbd3020ac4bce1c470fcd6e7b8265359260a6c0d3ec36f1b3b74d604589"></a>

#### `read.context-purchases-e33271286f0c` / `overdue-refund#refund`

- **故事步骤** `overdue-refund` · `refund`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `readRequestRefund` · `GET /refund-requests/{refundRequestId}` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `derived` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `service-id` · `$["started_at"]` = `"2026-04-05T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e33271286f0c/overdue-refund%23refund/identity` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/link/curies` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/link/ev%3Abreached-request` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/link/ev%3Aconfirm-refund` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/link/ev%3Acontract` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/link/self` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/location` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/schema` · `read.context-purchases-e33271286f0c/overdue-refund%23refund/status`
- **客户端验收场景** `["interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2","read.context-purchases-e33271286f0c","overdue-refund#refund"]` · `story` `overdue-refund` `#/steps/0` · `implementation` `route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post` · `acceptance` `["overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated","overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refund__state-duplicate-singleton","overdue-refund__neg__refund__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e33271286f0c","overdue-refund#refund"]`
- **验收步骤** 执行 `branch-relation.request.refund-request.shipmentRequestRefund` → 观察 `client-obligation-bb6570d761a6d53391c78725328c65ee0badbefe718aeec7fd16ae8537b0059d`
- **停止条件** `9842b2e5-eaba-5f34-b864-95d82149f293`
- **客户端义务** `client-obligation-bb6570d761a6d53391c78725328c65ee0badbefe718aeec7fd16ae8537b0059d` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `branch-relation.request.refund-request.shipmentRequestRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/overdue-refund%23refund/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-branch-relation-request-refu-27aa67e1fc0da3b437e6e7e1929288155d9b7f4cbb94eb2a794b144a4daebdbd--interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2--a05bb3b1dee4bf056eb6743bb59da5b056b42d2151c3e4f337ecffb6299762a9"></a>

#### `read.context-wholesale-e33271286f0c` / `overdue-refund#refund`

- **故事步骤** `overdue-refund` · `refund`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `branch-relation.request.refund-request.shipmentRequestRefund` · `POST /purchase-orders/{contractId}/shipment/compensations/refund` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post`
- **入口资格** 从 `overdue-refund#refund#discover` 提供的当前关系 `ev:compensate-refund` 进入
- **场景前置** `wholesale-order#ship` · `overdue-refund#refund#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-refund`
- **详情读取** `readRequestRefund` · `GET /refund-requests/{refundRequestId}` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.refund-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-06T09:00:00Z"` · `derived` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64"` · `service-id` · `$["started_at"]` = `"2026-04-05T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/overdue-refund%23refund/identity` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/link/curies` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/link/ev%3Abreached-request` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/link/ev%3Aconfirm-refund` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/link/ev%3Acontract` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/link/self` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/location` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/schema` · `read.context-wholesale-e33271286f0c/overdue-refund%23refund/status`
- **客户端验收场景** `["interaction-9799fdbbd7a97cf7a7022b1f3eed58920d9381993b6ff9cf2eac3700c744c8c2","read.context-wholesale-e33271286f0c","overdue-refund#refund"]` · `story` `overdue-refund` `#/steps/0` · `implementation` `route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1compensations~1refund/post` · `acceptance` `["overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated","overdue-refund__http__refund__route.branch-relation.request.refund-request.shipment.9842b2e5-eaba-5f34-b864-95d82149f293__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refund__state-duplicate-singleton","overdue-refund__neg__refund__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-wholesale-e33271286f0c","overdue-refund#refund"]`
- **验收步骤** 执行 `branch-relation.request.refund-request.shipmentRequestRefund` → 观察 `client-obligation-04b854917c1fff52be223e22d2526a0ce6146af7f6b956792f53ba1418c10ad2`
- **停止条件** `9842b2e5-eaba-5f34-b864-95d82149f293`
- **客户端义务** `client-obligation-04b854917c1fff52be223e22d2526a0ce6146af7f6b956792f53ba1418c10ad2` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `branch-relation.request.refund-request.shipmentRequestRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/overdue-refund%23refund/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5"></a>

## 登记签收凭证

能力卡 [`cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5`](slices/cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5.json)

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea"></a>

### confirmConfirmationReceipt

确认收货

- **交互** `interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#receive` · `wholesale-order#received#discover`
- **关联任务** [`implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad`](tasks.md#implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad) · [`implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4`](tasks.md#implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4) · [`implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e`](tasks.md#implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e)
- **关联操作** `confirmConfirmationReceipt`
- **来源** `story` `wholesale-order` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea--1e812a0a0ad35e2e38919875bdbd685d6998a5cd8ff1b149c0e238287cd1258b"></a>

#### `wholesale-order` / `wholesale-order#received`

- **故事步骤** `wholesale-order` · `received`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post`
- **入口资格** 从 `wholesale-order#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `wholesale-order#receive` · `wholesale-order#received#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-72-65-63-65-69-76-65-64"` · `service-id`
- **HTTP 义务** `wholesale-order/wholesale-order%23received/identity` · `wholesale-order/wholesale-order%23received/json-equal/%24%5B%22confirmed_at%22%5D` · `wholesale-order/wholesale-order%23received/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23received/link/curies` · `wholesale-order/wholesale-order%23received/link/ev%3Acontract` · `wholesale-order/wholesale-order%23received/link/ev%3Arequest` · `wholesale-order/wholesale-order%23received/link/self` · `wholesale-order/wholesale-order%23received/location` · `wholesale-order/wholesale-order%23received/schema` · `wholesale-order/wholesale-order%23received/status`
- **客户端验收场景** `["interaction-5714cc7d082c9e42a78b1193bee70618541647cea04e1181d6fbe4b2c899c5ea","wholesale-order","wholesale-order#received"]` · `story` `wholesale-order` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post` · `acceptance` `["wholesale-order","wholesale-order#received"]`
- **验收步骤** 执行 `confirmConfirmationReceipt` → 观察 `client-obligation-90be7057962f5d749351f4fe480836e8439852c7e1e46cb4d96496d7cd2d6447`
- **停止条件** `3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **客户端义务** `client-obligation-90be7057962f5d749351f4fe480836e8439852c7e1e46cb4d96496d7cd2d6447` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23received/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f"></a>

### confirmConfirmationReceipt

确认收货

- **交互** `interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **关联任务** [`implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad`](tasks.md#implementation-task-32f479bc01923244f584b1cd1c5f0bee40563abc8eca54f2d8c8829efd8d8bad) · [`implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4`](tasks.md#implementation-task-e8ecb421d8a185583727b69af46c1deb24189aaea2effb4d7d9f9d884e6dded4) · [`implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e`](tasks.md#implementation-task-a37022cdede9c25a2bbe64d17fa9a00b3d5154296fbceb09c55f9b831a6cee0e)
- **关联操作** `confirmConfirmationReceipt`
- **来源** `story` `cart-checkout` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post` · `acceptance` `["cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated","cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__received__state-duplicate-singleton","cart-checkout__neg__received__state-duplicate-singleton#reject"]`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.id` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **结果** `accepted` · `3768b04f-29a2-5e02-bd05-c8297ccec28b.confirmed_at` · 来源 `service` · 详情读取 `route.read.3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **失败与恢复** `authorization` · `["cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated","cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__received__state-duplicate-singleton","cart-checkout__neg__received__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--cce57bfcd4dc71c3955078c90c5317d54da33c1831b24784959204251cfa069d"></a>

#### `cart-checkout` / `cart-checkout#received`

- **故事步骤** `cart-checkout` · `received`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"` · `service-id`
- **HTTP 义务** `cart-checkout/cart-checkout%23received/identity` · `cart-checkout/cart-checkout%23received/json-equal/%24%5B%22confirmed_at%22%5D` · `cart-checkout/cart-checkout%23received/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23received/link/curies` · `cart-checkout/cart-checkout%23received/link/ev%3Acontract` · `cart-checkout/cart-checkout%23received/link/ev%3Arequest` · `cart-checkout/cart-checkout%23received/link/self` · `cart-checkout/cart-checkout%23received/location` · `cart-checkout/cart-checkout%23received/schema` · `cart-checkout/cart-checkout%23received/status`
- **客户端验收场景** `["interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f","cart-checkout","cart-checkout#received"]` · `story` `cart-checkout` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post` · `acceptance` `["cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated","cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__received__state-duplicate-singleton","cart-checkout__neg__received__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#received"]`
- **验收步骤** 执行 `confirmConfirmationReceipt` → 观察 `client-obligation-2154776154179d97e52efb24257743899df98aae4ed848cc3e83dd0641b21dde`
- **停止条件** `3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **客户端义务** `client-obligation-2154776154179d97e52efb24257743899df98aae4ed848cc3e83dd0641b21dde` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23received/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--f2af17e63f696a8a9a344ec9b967f342dbf6f0253410753db0e97082735bd978"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#received`

- **故事步骤** `cart-checkout` · `received`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"` · `service-id`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23received/identity` · `read.context-online-e021cafa7277/cart-checkout%23received/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23received/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23received/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23received/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23received/link/ev%3Arequest` · `read.context-online-e021cafa7277/cart-checkout%23received/link/self` · `read.context-online-e021cafa7277/cart-checkout%23received/location` · `read.context-online-e021cafa7277/cart-checkout%23received/schema` · `read.context-online-e021cafa7277/cart-checkout%23received/status`
- **客户端验收场景** `["interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f","read.context-online-e021cafa7277","cart-checkout#received"]` · `story` `cart-checkout` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post` · `acceptance` `["cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated","cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__received__state-duplicate-singleton","cart-checkout__neg__received__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#received"]`
- **验收步骤** 执行 `confirmConfirmationReceipt` → 观察 `client-obligation-bb8d34062c0eb346f58316aa2f0e1b3dbf57375ce986c43e1b7e00b50c5bec6d`
- **停止条件** `3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **客户端义务** `client-obligation-bb8d34062c0eb346f58316aa2f0e1b3dbf57375ce986c43e1b7e00b50c5bec6d` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23received/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-3768b04f-29a2-5e02-b-e8695af35c9bd914a6b5c5bf1571971422f2f86fb3acb4e871618c89bcdf7ea5--interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f--6222fd9f43ef58e9410c45a566bfc23e4d3bbb5f46678854cc88cb9171144c1a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#received`

- **故事步骤** `cart-checkout` · `received`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationReceipt` · `POST /purchase-orders/{contractId}/receipt/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post`
- **入口资格** 从 `cart-checkout#received#discover` 提供的当前关系 `ev:confirm-receipt` 进入
- **场景前置** `cart-checkout#receive` · `cart-checkout#received#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationReceipt` · `GET /receipt-confirmations/{receiptConfirmationId}` · `#/paths/~1receipt-confirmations~1%7BreceiptConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65-64"` · `service-id`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23received/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23received/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23received/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23received/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23received/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23received/link/ev%3Arequest` · `read.context-purchases-e021cafa7277/cart-checkout%23received/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23received/location` · `read.context-purchases-e021cafa7277/cart-checkout%23received/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23received/status`
- **客户端验收场景** `["interaction-f801eed82cd9e751980a4f7ff8059b2853f1611ae87e08d2befeccf5bcb6168f","read.context-purchases-e021cafa7277","cart-checkout#received"]` · `story` `cart-checkout` `#/steps/6` · `implementation` `route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt~1confirmation/post` · `acceptance` `["cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated","cart-checkout__http__received__route.confirm.3768b04f-29a2-5e02-bd05-c8297ccec28b__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__received__state-duplicate-singleton","cart-checkout__neg__received__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#received"]`
- **验收步骤** 执行 `confirmConfirmationReceipt` → 观察 `client-obligation-f2a7dc0cc885a095a74ada64a7de3d97e4943293cb96a86d901c488cdb5ce0c0`
- **停止条件** `3768b04f-29a2-5e02-bd05-c8297ccec28b`
- **客户端义务** `client-obligation-f2a7dc0cc885a095a74ada64a7de3d97e4943293cb96a86d901c488cdb5ce0c0` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23received/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f"></a>

## 登记支付货款凭证

能力卡 [`cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f`](slices/cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f.json)

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978"></a>

### confirmConfirmationPayment

确认支付

- **交互** `interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **关联任务** [`implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6`](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [`implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498`](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [`implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1`](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **关联操作** `confirmConfirmationPayment`
- **来源** `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--f18d276c297f013d586ae8f06c56582649eb404dd14cd67fff909e58fb48ded7"></a>

#### `overdue-refund` / `wholesale-order#paid`

- **故事步骤** `wholesale-order` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `overdue-refund/wholesale-order%23paid/identity` · `overdue-refund/wholesale-order%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `overdue-refund/wholesale-order%23paid/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order%23paid/link/curies` · `overdue-refund/wholesale-order%23paid/link/ev%3Acontract` · `overdue-refund/wholesale-order%23paid/link/ev%3Arequest` · `overdue-refund/wholesale-order%23paid/link/ev%3Arequest-shipment` · `overdue-refund/wholesale-order%23paid/link/self` · `overdue-refund/wholesale-order%23paid/location` · `overdue-refund/wholesale-order%23paid/schema` · `overdue-refund/wholesale-order%23paid/status`
- **客户端验收场景** `["interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978","overdue-refund","wholesale-order#paid"]` · `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["overdue-refund","wholesale-order#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-5a23c1d050517bc56fb3d12d9703522c823d941354dda98dc1c7d3b4623732e6`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-5a23c1d050517bc56fb3d12d9703522c823d941354dda98dc1c7d3b4623732e6` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--cdac321319313093ad440a7119aacc28b62f80cb2c8a751822886150fb4c5d61"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#paid`

- **故事步骤** `wholesale-order` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order%23paid/identity` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/link/ev%3Acontract` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/link/ev%3Arequest` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/link/ev%3Arequest-shipment` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/link/self` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/location` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/schema` · `read.context-purchases-e33271286f0c/wholesale-order%23paid/status`
- **客户端验收场景** `["interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978","read.context-purchases-e33271286f0c","wholesale-order#paid"]` · `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-181bd7c24342b145fd5b9658e3edf78e98b4b50726cada89d3a949ba0f101fba`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-181bd7c24342b145fd5b9658e3edf78e98b4b50726cada89d3a949ba0f101fba` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978--51a278411a93bcf12a87afed2233edee1e5f5e7c5fedcc2642da03fc056ed8d2"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#paid`

- **故事步骤** `wholesale-order` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order%23paid/identity` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/link/ev%3Acontract` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/link/ev%3Arequest` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/link/ev%3Arequest-shipment` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/location` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/schema` · `read.context-wholesale-e33271286f0c/wholesale-order%23paid/status`
- **客户端验收场景** `["interaction-2727514240083028a91954c4fd1f1030477a361f3dc2a605467cf46ff6de0978","read.context-wholesale-e33271286f0c","wholesale-order#paid"]` · `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-0500ed268c3c05e8c728047fa15b528b17ac62ef3aa2b021326509131181afc7`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-0500ed268c3c05e8c728047fa15b528b17ac62ef3aa2b021326509131181afc7` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa"></a>

### confirmConfirmationPayment

确认支付

- **交互** `interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **关联任务** [`implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6`](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [`implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498`](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [`implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1`](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **关联操作** `confirmConfirmationPayment`
- **来源** `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa--0c6f3843fd7ef80b17255d3c7c80d2702dc4cfd408accede5b26ec8df1464ed2"></a>

#### `wholesale-order` / `wholesale-order#paid`

- **故事步骤** `wholesale-order` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `wholesale-order#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `wholesale-order#pay` · `wholesale-order#paid#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `wholesale-order/wholesale-order%23paid/identity` · `wholesale-order/wholesale-order%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `wholesale-order/wholesale-order%23paid/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23paid/link/curies` · `wholesale-order/wholesale-order%23paid/link/ev%3Acontract` · `wholesale-order/wholesale-order%23paid/link/ev%3Arequest` · `wholesale-order/wholesale-order%23paid/link/ev%3Arequest-shipment` · `wholesale-order/wholesale-order%23paid/link/self` · `wholesale-order/wholesale-order%23paid/location` · `wholesale-order/wholesale-order%23paid/schema` · `wholesale-order/wholesale-order%23paid/status`
- **客户端验收场景** `["interaction-5e90c5985bedc456d0efc227ecfc673fe0e9f8e12d7c7895e3dce4e085f1ffaa","wholesale-order","wholesale-order#paid"]` · `story` `wholesale-order` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["wholesale-order","wholesale-order#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-2734ec3591d6f5260a25d796265bbec05d59e7667e309bb8e64f100463a27e75`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-2734ec3591d6f5260a25d796265bbec05d59e7667e309bb8e64f100463a27e75` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e"></a>

### confirmConfirmationPayment

确认支付

- **交互** `interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **关联任务** [`implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6`](tasks.md#implementation-task-7e74311d76ee877d488fafb647b1213d4cf3f4ce6fbda02922a41b1304a3a9c6) · [`implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498`](tasks.md#implementation-task-04cdfae4de8bd06fd3530f3a76fbe527b6737e5c4d7f31bd07ba3ad8812ad498) · [`implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1`](tasks.md#implementation-task-8ebab67822bb55e9a3b601a41d0262d5bac39c19a3d3d2e5dfd8ced23a4413a1)
- **关联操作** `confirmConfirmationPayment`
- **来源** `story` `cart-checkout` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated","cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__paid__state-duplicate-singleton","cart-checkout__neg__paid__state-duplicate-singleton#reject"]`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.id` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **结果** `accepted` · `a7a51170-5d3e-5b01-b3e1-0a8696bbd313.confirmed_at` · 来源 `service` · 详情读取 `route.read.a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **失败与恢复** `authorization` · `["cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated","cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__paid__state-duplicate-singleton","cart-checkout__neg__paid__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--2d8b80d27b1e4bf21cdb71999c8c27e98e357ebf361c422ca90ab7d8d610e8c8"></a>

#### `cart-checkout` / `cart-checkout#paid`

- **故事步骤** `cart-checkout` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `cart-checkout/cart-checkout%23paid/identity` · `cart-checkout/cart-checkout%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `cart-checkout/cart-checkout%23paid/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23paid/link/curies` · `cart-checkout/cart-checkout%23paid/link/ev%3Acontract` · `cart-checkout/cart-checkout%23paid/link/ev%3Arequest` · `cart-checkout/cart-checkout%23paid/link/ev%3Arequest-shipment` · `cart-checkout/cart-checkout%23paid/link/self` · `cart-checkout/cart-checkout%23paid/location` · `cart-checkout/cart-checkout%23paid/schema` · `cart-checkout/cart-checkout%23paid/status`
- **客户端验收场景** `["interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e","cart-checkout","cart-checkout#paid"]` · `story` `cart-checkout` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated","cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__paid__state-duplicate-singleton","cart-checkout__neg__paid__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-87e2d7df93cf31ebf043e3f1cae3ee43693c75d4529618f19c00abfa43a78679`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-87e2d7df93cf31ebf043e3f1cae3ee43693c75d4529618f19c00abfa43a78679` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--923fe7a35dfe40a16b93661d7cb281098725f4d3743a9a9ceb04319bab425815"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#paid`

- **故事步骤** `cart-checkout` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23paid/identity` · `read.context-online-e021cafa7277/cart-checkout%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23paid/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23paid/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23paid/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23paid/link/ev%3Arequest` · `read.context-online-e021cafa7277/cart-checkout%23paid/link/ev%3Arequest-shipment` · `read.context-online-e021cafa7277/cart-checkout%23paid/link/self` · `read.context-online-e021cafa7277/cart-checkout%23paid/location` · `read.context-online-e021cafa7277/cart-checkout%23paid/schema` · `read.context-online-e021cafa7277/cart-checkout%23paid/status`
- **客户端验收场景** `["interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e","read.context-online-e021cafa7277","cart-checkout#paid"]` · `story` `cart-checkout` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated","cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__paid__state-duplicate-singleton","cart-checkout__neg__paid__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-391b9f5ef9228ea4f78c3efe486fde6b710d1247ac511e7963d9642d08c46ca2`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-391b9f5ef9228ea4f78c3efe486fde6b710d1247ac511e7963d9642d08c46ca2` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-a7a51170-5d3e-5b01-b-eb2ce2bb42b94609b66cc444390a0238841ae053940d278091c61087b0c29b4f--interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e--4bea6b153c3d288d56eda637e0cde59166dd640f6470cfdb2fa1b2c6f171440a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#paid`

- **故事步骤** `cart-checkout` · `paid`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `confirmConfirmationPayment` · `POST /purchase-orders/{contractId}/payment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post`
- **入口资格** 从 `cart-checkout#paid#discover` 提供的当前关系 `ev:confirm-payment` 进入
- **场景前置** `cart-checkout#pay` · `cart-checkout#paid#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-shipment`
- **详情读取** `readConfirmationPayment` · `GET /payment-confirmations/{paymentConfirmationId}` · `#/paths/~1payment-confirmations~1%7BpaymentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-69-64"` · `service-id`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23paid/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/link/ev%3Arequest` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/link/ev%3Arequest-shipment` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/location` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23paid/status`
- **客户端验收场景** `["interaction-d0ce53996a2d7453c5e932aa9d36652d933876bdd2bf620705cdbd4e2eedbd6e","read.context-purchases-e021cafa7277","cart-checkout#paid"]` · `story` `cart-checkout` `#/steps/2` · `implementation` `route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment~1confirmation/post` · `acceptance` `["cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated","cart-checkout__http__paid__route.confirm.a7a51170-5d3e-5b01-b3e1-0a8696bbd313__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__paid__state-duplicate-singleton","cart-checkout__neg__paid__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#paid"]`
- **验收步骤** 执行 `confirmConfirmationPayment` → 观察 `client-obligation-d0fa2889029cf5ba534be9faa0310ab66483af8f32c77efa764c206c772ae14f`
- **停止条件** `a7a51170-5d3e-5b01-b3e1-0a8696bbd313`
- **客户端义务** `client-obligation-d0fa2889029cf5ba534be9faa0310ab66483af8f32c77efa764c206c772ae14f` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `confirmConfirmationPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23paid/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e"></a>

## 登记发货凭证

能力卡 [`cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e`](slices/cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e.json)

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741"></a>

### confirmConfirmationShipment

确认发货

- **交互** `interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#ship` · `wholesale-order#sent#discover`
- **关联任务** [`implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97`](tasks.md#implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97) · [`implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0`](tasks.md#implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0) · [`implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506`](tasks.md#implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506)
- **关联操作** `confirmConfirmationShipment`
- **来源** `story` `wholesale-order` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741--e116d50a70f6830ab6af7e24183f326318e83b275a4d8f911fcc512ba9ab01a1"></a>

#### `wholesale-order` / `wholesale-order#sent`

- **故事步骤** `wholesale-order` · `sent`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `wholesale-order#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `wholesale-order#ship` · `wholesale-order#sent#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-65-6e-74"` · `service-id`
- **HTTP 义务** `wholesale-order/wholesale-order%23sent/identity` · `wholesale-order/wholesale-order%23sent/json-equal/%24%5B%22confirmed_at%22%5D` · `wholesale-order/wholesale-order%23sent/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23sent/link/curies` · `wholesale-order/wholesale-order%23sent/link/ev%3Acontract` · `wholesale-order/wholesale-order%23sent/link/ev%3Arequest` · `wholesale-order/wholesale-order%23sent/link/ev%3Arequest-receipt` · `wholesale-order/wholesale-order%23sent/link/self` · `wholesale-order/wholesale-order%23sent/location` · `wholesale-order/wholesale-order%23sent/schema` · `wholesale-order/wholesale-order%23sent/status`
- **客户端验收场景** `["interaction-16ae069e10681f05186bfec059ddb421cf87911b75c0c2a2a41afbfd8d2ab741","wholesale-order","wholesale-order#sent"]` · `story` `wholesale-order` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["wholesale-order","wholesale-order#sent"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-3b56ac2be9bb6d47b8bf4fef5c94d1abdc0a8234d26afee71a5ba3803d3412a0`
- **停止条件** `d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **客户端义务** `client-obligation-3b56ac2be9bb6d47b8bf4fef5c94d1abdc0a8234d26afee71a5ba3803d3412a0` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23sent/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1"></a>

### confirmConfirmationShipment

确认发货

- **交互** `interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **关联任务** [`implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97`](tasks.md#implementation-task-0d8e0cda4edd35f730133dfede715303627cb1262cb77683b1c05d377d19ca97) · [`implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0`](tasks.md#implementation-task-c364bab1a43f9b485a83e254c977136b76afb3797c0f4b1976a8b82043d0abc0) · [`implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506`](tasks.md#implementation-task-76051fd1781e76db106d3ce9a35d60683a2fa5db768ce389531d52b3119dd506)
- **关联操作** `confirmConfirmationShipment`
- **来源** `story` `cart-checkout` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated","cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__sent__state-deadline-expired","cart-checkout__neg__sent__state-deadline-expired#reject"]` · `acceptance` `["cart-checkout__neg__sent__state-duplicate-singleton","cart-checkout__neg__sent__state-duplicate-singleton#reject"]`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.id` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **结果** `accepted` · `d39986b0-95c6-5834-807c-54ec6ef60ffd.confirmed_at` · 来源 `service` · 详情读取 `route.read.d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **失败与恢复** `authorization` · `["cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated","cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__sent__state-deadline-expired","cart-checkout__neg__sent__state-deadline-expired#reject"]` · state.deadline\_expired · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__sent__state-duplicate-singleton","cart-checkout__neg__sent__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--94601761cf15fc5ede7d5f0d461d53349262c5c55c9a12e928b7c04b8e5ab773"></a>

#### `cart-checkout` / `cart-checkout#sent`

- **故事步骤** `cart-checkout` · `sent`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"` · `service-id`
- **HTTP 义务** `cart-checkout/cart-checkout%23sent/identity` · `cart-checkout/cart-checkout%23sent/json-equal/%24%5B%22confirmed_at%22%5D` · `cart-checkout/cart-checkout%23sent/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23sent/link/curies` · `cart-checkout/cart-checkout%23sent/link/ev%3Acontract` · `cart-checkout/cart-checkout%23sent/link/ev%3Arequest` · `cart-checkout/cart-checkout%23sent/link/ev%3Arequest-receipt` · `cart-checkout/cart-checkout%23sent/link/self` · `cart-checkout/cart-checkout%23sent/location` · `cart-checkout/cart-checkout%23sent/schema` · `cart-checkout/cart-checkout%23sent/status`
- **客户端验收场景** `["interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1","cart-checkout","cart-checkout#sent"]` · `story` `cart-checkout` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated","cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__sent__state-deadline-expired","cart-checkout__neg__sent__state-deadline-expired#reject"]` · `acceptance` `["cart-checkout__neg__sent__state-duplicate-singleton","cart-checkout__neg__sent__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#sent"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-69b4665d2e9f81d2614c7f7b4ebde26d8e36248fad3df040aff78b5a25676c50`
- **停止条件** `d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **客户端义务** `client-obligation-69b4665d2e9f81d2614c7f7b4ebde26d8e36248fad3df040aff78b5a25676c50` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23sent/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--bc35a0b8ee39e8703bb5a2c6e514ec471f4bdb6a45c5e24557183086c5f54b10"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#sent`

- **故事步骤** `cart-checkout` · `sent`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"` · `service-id`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23sent/identity` · `read.context-online-e021cafa7277/cart-checkout%23sent/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sent/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sent/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23sent/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23sent/link/ev%3Arequest` · `read.context-online-e021cafa7277/cart-checkout%23sent/link/ev%3Arequest-receipt` · `read.context-online-e021cafa7277/cart-checkout%23sent/link/self` · `read.context-online-e021cafa7277/cart-checkout%23sent/location` · `read.context-online-e021cafa7277/cart-checkout%23sent/schema` · `read.context-online-e021cafa7277/cart-checkout%23sent/status`
- **客户端验收场景** `["interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1","read.context-online-e021cafa7277","cart-checkout#sent"]` · `story` `cart-checkout` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated","cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__sent__state-deadline-expired","cart-checkout__neg__sent__state-deadline-expired#reject"]` · `acceptance` `["cart-checkout__neg__sent__state-duplicate-singleton","cart-checkout__neg__sent__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#sent"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-9e2c80350b92d51b72560536dfb0a42b9f27beaf58d9e15c9e833c44e9491842`
- **停止条件** `d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **客户端义务** `client-obligation-9e2c80350b92d51b72560536dfb0a42b9f27beaf58d9e15c9e833c44e9491842` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23sent/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-d39986b0-95c6-5834-8-082437ffdf47def42f8bed7e05d6b1ea76a0f5f7b4b8a3f751c92046246e948e--interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1--ed5ffba47c72b283418d537de408783212b3d66809447e97830c22c625a0509a"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#sent`

- **故事步骤** `cart-checkout` · `sent`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationShipment` · `POST /purchase-orders/{contractId}/shipment/confirmation` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post`
- **入口资格** 从 `cart-checkout#sent#discover` 提供的当前关系 `ev:confirm-shipment` 进入
- **场景前置** `cart-checkout#ship` · `cart-checkout#sent#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-receipt`
- **详情读取** `readConfirmationShipment` · `GET /shipment-confirmations/{shipmentConfirmationId}` · `#/paths/~1shipment-confirmations~1%7BshipmentConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-65-6e-74"` · `service-id`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23sent/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/link/ev%3Arequest` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/link/ev%3Arequest-receipt` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/location` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23sent/status`
- **客户端验收场景** `["interaction-2261f17e01a76994b6128894661719219dd83c865643c2032756621e01a9b9e1","read.context-purchases-e021cafa7277","cart-checkout#sent"]` · `story` `cart-checkout` `#/steps/4` · `implementation` `route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment~1confirmation/post` · `acceptance` `["cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated","cart-checkout__http__sent__route.confirm.d39986b0-95c6-5834-807c-54ec6ef60ffd__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__sent__state-deadline-expired","cart-checkout__neg__sent__state-deadline-expired#reject"]` · `acceptance` `["cart-checkout__neg__sent__state-duplicate-singleton","cart-checkout__neg__sent__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#sent"]`
- **验收步骤** 执行 `confirmConfirmationShipment` → 观察 `client-obligation-e01a93eef9425ef4d940acb08f9ce32c4a8227e14394ca319bf9ddadd424f054`
- **停止条件** `d39986b0-95c6-5834-807c-54ec6ef60ffd`
- **客户端义务** `client-obligation-e01a93eef9425ef4d940acb08f9ce32c4a8227e14394ca319bf9ddadd424f054` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23sent/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f"></a>

## 登记逾期退款凭证

能力卡 [`cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f`](slices/cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f.json)

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30"></a>

### confirmConfirmationRefund

确认退款

- **交互** `interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **关联任务** [`implementation-task-0703260ff04b4e2e40eccc9706a5943c9f67b057b988cd0fa58ccc13fc00b7a6`](tasks.md#implementation-task-0703260ff04b4e2e40eccc9706a5943c9f67b057b988cd0fa58ccc13fc00b7a6) · [`implementation-task-7cb4ac5de408469f03390cf75b2698bb31a27ac69b8c7eb2420ee312c5d08385`](tasks.md#implementation-task-7cb4ac5de408469f03390cf75b2698bb31a27ac69b8c7eb2420ee312c5d08385) · [`implementation-task-d4465cfd07848852657840f96fb46dab634250463a29696bab12688a4dbbfc4e`](tasks.md#implementation-task-d4465cfd07848852657840f96fb46dab634250463a29696bab12688a4dbbfc4e)
- **关联操作** `confirmConfirmationRefund`
- **来源** `story` `overdue-refund` `#/steps/1` · `implementation` `route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post` · `acceptance` `["overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated","overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refunded__state-duplicate-singleton","overdue-refund__neg__refunded__state-duplicate-singleton#reject"]`
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` · 来源 `service` · 详情读取 `route.read.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.id` · 来源 `service` · 详情读取 `route.read.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **结果** `accepted` · `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83.confirmed_at` · 来源 `service` · 详情读取 `route.read.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **失败与恢复** `authorization` · `["overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated","overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["overdue-refund__neg__refunded__state-duplicate-singleton","overdue-refund__neg__refunded__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--4e0946f91c9b92cabe4625027b2b9f5a5504dee0c4ca08845e64175b6d0925cc"></a>

#### `overdue-refund` / `overdue-refund#refunded`

- **故事步骤** `overdue-refund` · `refunded`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}` · `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `service-time` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"` · `service-id`
- **HTTP 义务** `overdue-refund/overdue-refund%23refunded/identity` · `overdue-refund/overdue-refund%23refunded/json-equal/%24%5B%22confirmed_at%22%5D` · `overdue-refund/overdue-refund%23refunded/json-equal/%24%5B%22id%22%5D` · `overdue-refund/overdue-refund%23refunded/link/curies` · `overdue-refund/overdue-refund%23refunded/link/ev%3Acontract` · `overdue-refund/overdue-refund%23refunded/link/ev%3Arequest` · `overdue-refund/overdue-refund%23refunded/link/self` · `overdue-refund/overdue-refund%23refunded/location` · `overdue-refund/overdue-refund%23refunded/schema` · `overdue-refund/overdue-refund%23refunded/status`
- **客户端验收场景** `["interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30","overdue-refund","overdue-refund#refunded"]` · `story` `overdue-refund` `#/steps/1` · `implementation` `route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post` · `acceptance` `["overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated","overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refunded__state-duplicate-singleton","overdue-refund__neg__refunded__state-duplicate-singleton#reject"]` · `acceptance` `["overdue-refund","overdue-refund#refunded"]`
- **验收步骤** 执行 `confirmConfirmationRefund` → 观察 `client-obligation-444be47500759522e3493788a9dc966bf611485854b9557ee9aa7f572e288e6f`
- **停止条件** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **客户端义务** `client-obligation-444be47500759522e3493788a9dc966bf611485854b9557ee9aa7f572e288e6f` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `overdue-refund/overdue-refund%23refunded/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--ed254cf2f2dec4aaa7886d0d8f0cff4104323bb381113eac24bfa7d849b9b477"></a>

#### `read.context-purchases-e33271286f0c` / `overdue-refund#refunded`

- **故事步骤** `overdue-refund` · `refunded`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}` · `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `service-time` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"` · `service-id`
- **HTTP 义务** `read.context-purchases-e33271286f0c/overdue-refund%23refunded/identity` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/link/curies` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/link/ev%3Acontract` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/link/ev%3Arequest` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/link/self` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/location` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/schema` · `read.context-purchases-e33271286f0c/overdue-refund%23refunded/status`
- **客户端验收场景** `["interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30","read.context-purchases-e33271286f0c","overdue-refund#refunded"]` · `story` `overdue-refund` `#/steps/1` · `implementation` `route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post` · `acceptance` `["overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated","overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refunded__state-duplicate-singleton","overdue-refund__neg__refunded__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e33271286f0c","overdue-refund#refunded"]`
- **验收步骤** 执行 `confirmConfirmationRefund` → 观察 `client-obligation-143f2e897ea3a78ca6e238a77d1f345a1c14780daa40d681e55234a0f16032ac`
- **停止条件** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **客户端义务** `client-obligation-143f2e897ea3a78ca6e238a77d1f345a1c14780daa40d681e55234a0f16032ac` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/overdue-refund%23refunded/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-confirm-e0a1545d-6ffb-5c5a-b-bd54115447d660fabb2c731fe67089f29ed8db75c3381180604785ddb9228a4f--interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30--27aa25430c1d342c2f378c31bd9645f8e8b3066dbe8ac27a1578c9e9b356ff35"></a>

#### `read.context-wholesale-e33271286f0c` / `overdue-refund#refunded`

- **故事步骤** `overdue-refund` · `refunded`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `confirmConfirmationRefund` · `POST /refund-requests/{refundRequestId}/confirmation` · `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post`
- **入口资格** 从 `overdue-refund#refunded#discover` 提供的当前关系 `ev:confirm-refund` 进入
- **场景前置** `overdue-refund#refund` · `overdue-refund#refunded#discover`
- **资源绑定** `refundRequestId` 来自 `overdue-refund_capture_18_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `readConfirmationRefund` · `GET /refund-confirmations/{refundConfirmationId}` · `#/paths/~1refund-confirmations~1%7BrefundConfirmationId%7D/get`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-04-05T09:00:00Z"` · `service-time` · `$["id"]` = `"story-6f-76-65-72-64-75-65-2d-72-65-66-75-6e-64-23-72-65-66-75-6e-64-65-64"` · `service-id`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/identity` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/json-equal/%24%5B%22confirmed_at%22%5D` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/link/curies` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/link/ev%3Acontract` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/link/ev%3Arequest` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/link/self` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/location` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/schema` · `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/status`
- **客户端验收场景** `["interaction-7b979f634789535f3a6754fdfc4ca1e04866e7e7459f4e975e389694361fef30","read.context-wholesale-e33271286f0c","overdue-refund#refunded"]` · `story` `overdue-refund` `#/steps/1` · `implementation` `route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83` `#/paths/~1refund-requests~1%7BrefundRequestId%7D~1confirmation/post` · `acceptance` `["overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated","overdue-refund__http__refunded__route.confirm.e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83__auth-unauthenticated#check"]` · `acceptance` `["overdue-refund__neg__refunded__state-duplicate-singleton","overdue-refund__neg__refunded__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-wholesale-e33271286f0c","overdue-refund#refunded"]`
- **验收步骤** 执行 `confirmConfirmationRefund` → 观察 `client-obligation-02bd157d96c6f53a1825736f16d4562efc17145f0cbed4c535506230679c88ab`
- **停止条件** `e0a1545d-6ffb-5c5a-bfc3-7b1d95b1fe83`
- **客户端义务** `client-obligation-02bd157d96c6f53a1825736f16d4562efc17145f0cbed4c535506230679c88ab` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `confirmConfirmationRefund` · `real-client` · 预期 `{"fields":{},"forbidden":["confirmed_at","id"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/overdue-refund%23refunded/status`
- **待确认** `confirmed_at`、`id` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19"></a>

## 发起首轮询价

能力卡 [`cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19`](slices/cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19.json)

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2"></a>

### openRfpInquiry

询问批量采购条件

- **交互** `interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#tea`
- **关联任务** [`implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685`](tasks.md#implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685) · [`implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0`](tasks.md#implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0) · [`implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b`](tasks.md#implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b)
- **关联操作** `openRfpInquiry`
- **来源** `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated","wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__inquire__input-missing-required-quantity","wholesale-order-wholesale__neg__inquire__input-missing-required-quantity#reject"]`
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `sku_id` · `resource` · `id` · 可写 · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **失败与恢复** `authorization` · `["wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated","wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["wholesale-order-wholesale__neg__inquire__input-missing-required-quantity","wholesale-order-wholesale__neg__inquire__input-missing-required-quantity#reject"]` · input.missing\_required · 字段 `/quantity` · 停止当前操作

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2--1daaa30e6900ffe6113a45d10cea3a2769e9fc1ad4b17607c1f7f455676a0026"></a>

#### `wholesale-order-wholesale` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/identity` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/collection` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/curies` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/link/self` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/location` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/schema` · `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2","wholesale-order-wholesale","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated","wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__inquire__input-missing-required-quantity","wholesale-order-wholesale__neg__inquire__input-missing-required-quantity#reject"]` · `acceptance` `["wholesale-order-wholesale","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-34f41a74da29083653c784f206e23e0273868647fe55d61c6afbf5dcf93f0921`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-34f41a74da29083653c784f206e23e0273868647fe55d61c6afbf5dcf93f0921` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order-wholesale/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2--da65adb3e72ae580b6ca05940e0d039c8b4256ccf4cb00d8dffa2cf5a4c80668"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/identity` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/collection` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/curies` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/link/self` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/location` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/schema` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-74ea779fd6ada3899fbaf0f838a19cf81239d0eedf0a0b1f104aea6df13a03f2","read.context-wholesale-699913e541b4","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated","wholesale-order-wholesale__http__inquire__route.open.129be43c-84c6-58d5-8472-bec9a0383c60__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__inquire__input-missing-required-quantity","wholesale-order-wholesale__neg__inquire__input-missing-required-quantity#reject"]` · `acceptance` `["read.context-wholesale-699913e541b4","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-bd758db087c6ca9c96608e23bf3ba6f7fb83cf9bed14d5ef367bab9d1e52aef2`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-bd758db087c6ca9c96608e23bf3ba6f7fb83cf9bed14d5ef367bab9d1e52aef2` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96"></a>

### openRfpInquiry

询问批量采购条件

- **交互** `interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#tea`
- **关联任务** [`implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685`](tasks.md#implementation-task-0569103483416696829c5069da153088930680575f3ccdf44abb5563907f2685) · [`implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0`](tasks.md#implementation-task-baa414a05440ca711b054072e4664c4cc332f3c54f940948936ffca4f05555c0) · [`implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b`](tasks.md#implementation-task-dab9140bcadf0ef842c2a32ffdc1c49b002ccb8201262ad2f1e1ad761e69220b)
- **关联操作** `openRfpInquiry`
- **来源** `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post`
- **输入责任** `quantity` · `user` · `int` · 可写 · 必填
- **输入责任** `sku` · `user` · `id` · 可写 · 必填
- **输入责任** `sku_id` · `resource` · `id` · 可写 · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.id` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.started_at` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.expired_at` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.quantity` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`
- **结果** `accepted` · `129be43c-84c6-58d5-8472-bec9a0383c60.sku_id` · 来源 `service` · 详情读取 `route.read.129be43c-84c6-58d5-8472-bec9a0383c60`

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--297ceeca585391ae8dbdc43d9e5b37ffd92459b9e09906de4476810f76f90fe0"></a>

#### `overdue-refund` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `overdue-refund/wholesale-order-wholesale%23inquire/identity` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23inquire/link/collection` · `overdue-refund/wholesale-order-wholesale%23inquire/link/curies` · `overdue-refund/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `overdue-refund/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `overdue-refund/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `overdue-refund/wholesale-order-wholesale%23inquire/link/self` · `overdue-refund/wholesale-order-wholesale%23inquire/location` · `overdue-refund/wholesale-order-wholesale%23inquire/schema` · `overdue-refund/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96","overdue-refund","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["overdue-refund","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-127c82e24ebaedb5631f0e0b6206429481c811f2c304a06ca380dca28eea98e2`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-127c82e24ebaedb5631f0e0b6206429481c811f2c304a06ca380dca28eea98e2` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--61b827694151d915cea69df3f594d30ed315294f57f83ea11c56d5890794fbb2"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/identity` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/collection` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/link/self` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/location` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/schema` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96","read.context-purchases-e33271286f0c","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-3d48236c8281244fade0418876440f25829815f59b572774cc375f21b995f70f`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-3d48236c8281244fade0418876440f25829815f59b572774cc375f21b995f70f` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--76fe01298ce2d8d2919829426c3b6e5d76d0b4cf2a0811b3aa259af7a47e7ff8"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/identity` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/collection` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/location` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/schema` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96","read.context-wholesale-e33271286f0c","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-1a138ab75740e12ae2f6b2a06327d08e7d239a96cc4e5d447b2b4add5b382d39`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-1a138ab75740e12ae2f6b2a06327d08e7d239a96cc4e5d447b2b4add5b382d39` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-129be43c-84c6-58d5-8472-1294072b550f733f9dfff0de9546146b0e9a7e8bf692d842036a943015c76f19--interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96--d7ccd901da8770b1359a1a75c8b99fec9bde0acaf954d98597ecfac62672c21b"></a>

#### `wholesale-order` / `wholesale-order-wholesale#inquire`

- **故事步骤** `wholesale-order-wholesale` · `inquire`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpInquiry` · `POST /inquiries` · `#/paths/~1inquiries/post`
- **场景前置** `wholesale-order-wholesale#tea`
- **用例请求值** `quantity` = `50` · `sku` = `"tea"` · `sku_id` = `"tea"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:subject`
- **响应中不可用的关系** `ev:propose-initial-quotation`
- **详情读取** `readRfpInquiry` · `GET /inquiries/{inquiryId}` · `#/paths/~1inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-71-75-69-72-65"` · `service-id` · `$["quantity"]` = `50` · `caller` · `$["sku"]` = `"tea"` · `caller` · `$["sku_id"]` = `"tea"` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `wholesale-order/wholesale-order-wholesale%23inquire/identity` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22quantity%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22sku_id%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23inquire/link/collection` · `wholesale-order/wholesale-order-wholesale%23inquire/link/curies` · `wholesale-order/wholesale-order-wholesale%23inquire/link/ev%3Aproposals` · `wholesale-order/wholesale-order-wholesale%23inquire/link/ev%3Apropose-initial-quotation` · `wholesale-order/wholesale-order-wholesale%23inquire/link/ev%3Asubject` · `wholesale-order/wholesale-order-wholesale%23inquire/link/self` · `wholesale-order/wholesale-order-wholesale%23inquire/location` · `wholesale-order/wholesale-order-wholesale%23inquire/schema` · `wholesale-order/wholesale-order-wholesale%23inquire/status`
- **客户端验收场景** `["interaction-ecf4d9aa78166634539a90886f1983bfc76dbfa9bdbe47547a38759b8efa7e96","wholesale-order","wholesale-order-wholesale#inquire"]` · `story` `wholesale-order-wholesale` `#/steps/0` · `implementation` `route.open.129be43c-84c6-58d5-8472-bec9a0383c60` `#/paths/~1inquiries/post` · `acceptance` `["wholesale-order","wholesale-order-wholesale#inquire"]`
- **验收步骤** 提供 `quantity` → 提供 `sku` → 提供 `sku_id` → 执行 `openRfpInquiry` → 观察 `client-obligation-229adfab641872cf9bf70fc4329264c3cb408d29983ebf33825827cd25f33fc8`
- **停止条件** `129be43c-84c6-58d5-8472-bec9a0383c60`
- **客户端义务** `client-obligation-229adfab641872cf9bf70fc4329264c3cb408d29983ebf33825827cd25f33fc8` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpInquiry` · `real-client` · 预期 `{"fields":{"quantity":50,"sku":"tea","sku_id":"tea"},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order-wholesale%23inquire/status`
- **待确认** `expired_at`、`id`、`quantity`、`sku`、`sku_id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db"></a>

## 提交还价单，回应首轮报价

能力卡 [`cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db`](slices/cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db.json)

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815"></a>

### openRfpCounterInquiry

提出还价

- **交互** `interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **关联任务** [`implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464`](tasks.md#implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464) · [`implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14`](tasks.md#implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14) · [`implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205`](tasks.md#implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205)
- **关联操作** `openRfpCounterInquiry`
- **来源** `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated","wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor#reject"]`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **失败与恢复** `authorization` · `["wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated","wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor#reject"]` · input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815--862657489abf20dd8b068b3f47891ecf3ac775ebc5988f1e6150c8a206884925"></a>

#### `wholesale-order-wholesale` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `wholesale-order-wholesale/wholesale-order-wholesale%23counter/identity` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/link/curies` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/link/self` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/location` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/schema` · `wholesale-order-wholesale/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815","wholesale-order-wholesale","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated","wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["wholesale-order-wholesale","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-ff15bc6d6393a13dacbb7dd2b1e4df0ba94234873f5bcd5709f80a8b7df9dcb7`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-ff15bc6d6393a13dacbb7dd2b1e4df0ba94234873f5bcd5709f80a8b7df9dcb7` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order-wholesale/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815--538e688e7e04168ce7ee8ed0d7cfba9cc9aaba1dd514e912eb858b113758b7fa"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `wholesale-order-wholesale_capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/identity` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/link/curies` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/link/self` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/location` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/schema` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-867cf6feba1e873b57e18743c01181975e106a964e6afaee0d12be15547be815","read.context-wholesale-699913e541b4","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated","wholesale-order-wholesale__http__counter__route.open.3b63de4b-407e-58f0-9fa3-2e898837437c__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__counter__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["read.context-wholesale-699913e541b4","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-88db60dc69d3acfaa79e3532ef74775a00ac02a93724f4352d4bfc9129dbd504`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-88db60dc69d3acfaa79e3532ef74775a00ac02a93724f4352d4bfc9129dbd504` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8"></a>

### openRfpCounterInquiry

提出还价

- **交互** `interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **关联任务** [`implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464`](tasks.md#implementation-task-8e1d1affd52c8b46dc8f3d5b7dff4336caa83323ce4f3629a4c4aaf4a15d3464) · [`implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14`](tasks.md#implementation-task-99bc785b7f8ff187370132fa803bf3a575e9765847d58308cdddd771016cbb14) · [`implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205`](tasks.md#implementation-task-9b304ec1fc52d3554f0b090e5936ff9c963aec8a2915ad09e9a5b9736b97f205)
- **关联操作** `openRfpCounterInquiry`
- **来源** `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.id` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.started_at` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.expired_at` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`
- **结果** `accepted` · `3b63de4b-407e-58f0-9fa3-2e898837437c.unit_price_minor` · 来源 `service` · 详情读取 `route.read.3b63de4b-407e-58f0-9fa3-2e898837437c`

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--6f67007626a01b371fecc48015da04f517b5c4123e8009f2cfc383c54185a5b3"></a>

#### `overdue-refund` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `overdue-refund/wholesale-order-wholesale%23counter/identity` · `overdue-refund/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `overdue-refund/wholesale-order-wholesale%23counter/link/curies` · `overdue-refund/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `overdue-refund/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `overdue-refund/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `overdue-refund/wholesale-order-wholesale%23counter/link/self` · `overdue-refund/wholesale-order-wholesale%23counter/location` · `overdue-refund/wholesale-order-wholesale%23counter/schema` · `overdue-refund/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8","overdue-refund","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["overdue-refund","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-79e9e3799d0bec0d3358f36399a8366046b46bfe5d95b061fac97644a274e610`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-79e9e3799d0bec0d3358f36399a8366046b46bfe5d95b061fac97644a274e610` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--89e648200aba6938c1e3502a968ae87742bd94bc6f179e44986173cd4f9873a8"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `overdue-refund_capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/identity` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/link/self` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/location` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/schema` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8","read.context-purchases-e33271286f0c","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-48d8d1dd846852be30ac701abe76d1545657605203eb321686a1eaa5594068a4`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-48d8d1dd846852be30ac701abe76d1545657605203eb321686a1eaa5594068a4` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--74b23b8417cfcc2133e73ad9b4671a9ffa74697919fd608c4414e79c513b7082"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `overdue-refund_capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/identity` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/location` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/schema` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8","read.context-wholesale-e33271286f0c","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-ffbac2679af327319540922047619b3412ad3bac5f6da918bbd30683757fe76a`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-ffbac2679af327319540922047619b3412ad3bac5f6da918bbd30683757fe76a` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-open-3b63de4b-407e-58f0-9fa3-87f34a52a8b376033e3cd8a6295c8b6eeba3f96f9f11056d1a071c6e3d9931db--interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8--e624850c1fd171c20559603e0671a6630debbc8f87463783444cdcab60765d15"></a>

#### `wholesale-order` / `wholesale-order-wholesale#counter`

- **故事步骤** `wholesale-order-wholesale` · `counter`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `openRfpCounterInquiry` · `POST /initial-quotations/{initialQuotationId}/counter-inquiries` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post`
- **入口资格** 从 `wholesale-order-wholesale#counter#discover` 提供的当前关系 `ev:open-counter-inquiry` 进入
- **场景前置** `wholesale-order-wholesale#initial` · `wholesale-order-wholesale#counter#discover`
- **资源绑定** `initialQuotationId` 来自 `capture_4_0`
- **用例请求值** `unit_price_minor` = `900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:proposals`
- **响应中不可用的关系** `ev:propose-final-quotation`
- **详情读取** `readRfpCounterInquiry` · `GET /counter-inquiries/{inquiryId}` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-63-6f-75-6e-74-65-72"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `900` · `caller`
- **HTTP 义务** `wholesale-order/wholesale-order-wholesale%23counter/identity` · `wholesale-order/wholesale-order-wholesale%23counter/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23counter/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order-wholesale%23counter/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23counter/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order/wholesale-order-wholesale%23counter/link/curies` · `wholesale-order/wholesale-order-wholesale%23counter/link/ev%3Aproposal` · `wholesale-order/wholesale-order-wholesale%23counter/link/ev%3Aproposals` · `wholesale-order/wholesale-order-wholesale%23counter/link/ev%3Apropose-final-quotation` · `wholesale-order/wholesale-order-wholesale%23counter/link/self` · `wholesale-order/wholesale-order-wholesale%23counter/location` · `wholesale-order/wholesale-order-wholesale%23counter/schema` · `wholesale-order/wholesale-order-wholesale%23counter/status`
- **客户端验收场景** `["interaction-bd118e1e9b8aa801f41ddc0a8bed91407693dd24ac38e952e5f02b30b9ebacb8","wholesale-order","wholesale-order-wholesale#counter"]` · `story` `wholesale-order-wholesale` `#/steps/2` · `implementation` `route.open.3b63de4b-407e-58f0-9fa3-2e898837437c` `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D~1counter-inquiries/post` · `acceptance` `["wholesale-order","wholesale-order-wholesale#counter"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `openRfpCounterInquiry` → 观察 `client-obligation-7a9bc641e3030bc64f99d881a4e32a3c6ff5b3462a83cc6780d6d9573e78f338`
- **停止条件** `3b63de4b-407e-58f0-9fa3-2e898837437c`
- **客户端义务** `client-obligation-7a9bc641e3030bc64f99d881a4e32a3c6ff5b3462a83cc6780d6d9573e78f338` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `openRfpCounterInquiry` · `real-client` · 预期 `{"fields":{"unit_price_minor":900},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order-wholesale%23counter/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5"></a>

## 发起购物车组合报价

能力卡 [`cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5`](slices/cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5.json)

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9"></a>

### proposeProposalCart

核定组合价

- **交互** `interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9`
- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **关联任务** [`implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16`](tasks.md#implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16) · [`implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2`](tasks.md#implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2) · [`implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683`](tasks.md#implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683)
- **关联操作** `proposeProposalCart`
- **来源** `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post`
- **输入责任** `sku_ids` · `resource` · `list` · 可写 · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `selected_skus` · `service` · `list` · 禁填 · 选填 · service-value
- **输入责任** `basket_total_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--82491b4560da408426664b87738011020bc98d6fac097077f8c20b064a203571"></a>

#### `cart-checkout` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout/cart-checkout-online%23cart/identity` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `cart-checkout/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `cart-checkout/cart-checkout-online%23cart/link/collection` · `cart-checkout/cart-checkout-online%23cart/link/curies` · `cart-checkout/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `cart-checkout/cart-checkout-online%23cart/link/ev%3Asubject` · `cart-checkout/cart-checkout-online%23cart/link/self` · `cart-checkout/cart-checkout-online%23cart/location` · `cart-checkout/cart-checkout-online%23cart/schema` · `cart-checkout/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9","cart-checkout","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-4eca36a63b505937895d8428847e28dd631bad924da6ed5ab202c56f317e6bb6`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-4eca36a63b505937895d8428847e28dd631bad924da6ed5ab202c56f317e6bb6` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--f109fd7e46542bce0ab93f0df13cb96f4e70a3da891be0a1fc3ef51052c7979d"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout-online%23cart/identity` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/link/collection` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/link/curies` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/link/ev%3Asubject` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/link/self` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/location` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/schema` · `read.context-online-e021cafa7277/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9","read.context-online-e021cafa7277","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-458de6af052e0915fbda6b88fbf68674efd5b6f4702fd2a413b82f74ed7fdb60`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-458de6af052e0915fbda6b88fbf68674efd5b6f4702fd2a413b82f74ed7fdb60` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9--b6a54231408c23f422eb417185bacb965965cf773eaa8f6ff208dfb5d8be6fa9"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/identity` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/link/collection` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/link/ev%3Asubject` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/link/self` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/location` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/schema` · `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-1ee630119c83bed54a1bdb44465233fa182203dcd932a58bdf6b84f04cceaff9","read.context-purchases-e021cafa7277","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-c0bf53510303708d0ca6badfcca2d7eddbef0af6035f5c26e9321f4f3c0a96f8`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-c0bf53510303708d0ca6badfcca2d7eddbef0af6035f5c26e9321f4f3c0a96f8` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8"></a>

### proposeProposalCart

核定组合价

- **交互** `interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8`
- **角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **业务前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **关联任务** [`implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16`](tasks.md#implementation-task-28c1c1fdc0982c84423858829147cc5421338c894ad47eb17b5741e11d1d2b16) · [`implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2`](tasks.md#implementation-task-0f9831ea42ac6892401709d1003410fdda383d5b7535d321292904a5058260f2) · [`implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683`](tasks.md#implementation-task-50d654b6c65ab5b568ed7af96d0a6de37d85b25f835631bf9c7204e35cd4f683)
- **关联操作** `proposeProposalCart`
- **来源** `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]`
- **输入责任** `sku_ids` · `resource` · `list` · 可写 · 必填 · 候选资源 `ef87e29b-8bbb-5f80-8dbb-2ec6709e87d2`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **输入责任** `selected_skus` · `service` · `list` · 禁填 · 选填 · service-value
- **输入责任** `basket_total_minor` · `service` · `int` · 禁填 · 选填 · service-value
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.id` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.started_at` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.expired_at` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.selected_skus` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.basket_total_minor` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **结果** `accepted` · `854e7e15-5c7a-541d-843d-4cb5d68a42ab.sku_ids` · 来源 `service` · 详情读取 `route.read.854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **失败与恢复** `authorization` · `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]` · input.missing\_required · 字段 `/sku_ids` · 停止当前操作

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--33a5fa8346ce33cbd120fba4c39f74806f8ea496d53e0043cfc79f2e471c2511"></a>

#### `cart-checkout-online` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout-online/cart-checkout-online%23cart/identity` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `cart-checkout-online/cart-checkout-online%23cart/link/collection` · `cart-checkout-online/cart-checkout-online%23cart/link/curies` · `cart-checkout-online/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `cart-checkout-online/cart-checkout-online%23cart/link/ev%3Asubject` · `cart-checkout-online/cart-checkout-online%23cart/link/self` · `cart-checkout-online/cart-checkout-online%23cart/location` · `cart-checkout-online/cart-checkout-online%23cart/schema` · `cart-checkout-online/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8","cart-checkout-online","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]` · `acceptance` `["cart-checkout-online","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-b65e8850bd1f4c9a6dc7d1b423520c5fb896dbd39a16ff8e32f34d1be1e16489`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-b65e8850bd1f4c9a6dc7d1b423520c5fb896dbd39a16ff8e32f34d1be1e16489` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `cart-checkout-online/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--c7b3b4e149b1a73a4c8f4d0ec71ce5536413d6c9b3aa599dcf8abd57d024c7c7"></a>

#### `read.catalog-products` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.catalog-products/cart-checkout-online%23cart/identity` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `read.catalog-products/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `read.catalog-products/cart-checkout-online%23cart/link/collection` · `read.catalog-products/cart-checkout-online%23cart/link/curies` · `read.catalog-products/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `read.catalog-products/cart-checkout-online%23cart/link/ev%3Asubject` · `read.catalog-products/cart-checkout-online%23cart/link/self` · `read.catalog-products/cart-checkout-online%23cart/location` · `read.catalog-products/cart-checkout-online%23cart/schema` · `read.catalog-products/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8","read.catalog-products","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]` · `acceptance` `["read.catalog-products","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-d68442fa05ffbb063a1d5fed4d50968666ce554d8ce824c170c47b6d06e4b37a`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-d68442fa05ffbb063a1d5fed4d50968666ce554d8ce824c170c47b6d06e4b37a` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `read.catalog-products/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--775e3f7cbea6ea8ae9185a886f0d56fdfeac26cce14612f948ccc31942161072"></a>

#### `read.context-catalog-6bcd83a298c8` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/identity` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/link/collection` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/link/curies` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/link/ev%3Asubject` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/link/self` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/location` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/schema` · `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8","read.context-catalog-6bcd83a298c8","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]` · `acceptance` `["read.context-catalog-6bcd83a298c8","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-c0014a7ed57bc6297bcfe8cf4b530018aeb3a706de2db252c2b03c6f1f333f36`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-c0014a7ed57bc6297bcfe8cf4b530018aeb3a706de2db252c2b03c6f1f333f36` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `read.context-catalog-6bcd83a298c8/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-854e7e15-5c7a-541d-8-e8d598097a1a182e1687787ed6a887727ff8de645eff09bebc0da77be4166af5--interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8--37bb0f5bb2162f0401bcd9ced3e076e80f5ef134d171da344c880272200e57af"></a>

#### `read.context-online-6bcd83a298c8` / `cart-checkout-online#cart`

- **故事步骤** `cart-checkout-online` · `cart`
- **执行角色** `c7ba9636-e235-5ef9-b04e-7f0214558855`
- **入口操作** `proposeProposalCart` · `POST /carts` · `#/paths/~1carts/post`
- **场景前置** `cart-checkout-online#tea` · `cart-checkout-online#cup`
- **用例请求值** `sku_ids` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:subject`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalCart` · `GET /carts/{cartId}` · `#/paths/~1carts~1%7BcartId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `service-value` · `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-2d-6f-6e-6c-69-6e-65-23-63-61-72-74"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `service-value` · `$["sku_ids"]` = `["tea","cup"]` · `caller` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/identity` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22expired_at%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22id%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22sku_ids%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/json-equal/%24%5B%22started_at%22%5D` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/link/collection` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/link/curies` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/link/ev%3Asign-purchase-order` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/link/ev%3Asubject` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/link/self` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/location` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/schema` · `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/status`
- **客户端验收场景** `["interaction-999f36ea89d52216bde346707cf290d022da757c692fa4059ceeb327677ab4e8","read.context-online-6bcd83a298c8","cart-checkout-online#cart"]` · `story` `cart-checkout-online` `#/steps/0` · `implementation` `route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab` `#/paths/~1carts/post` · `acceptance` `["cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated","cart-checkout-online__http__cart__route.propose.854e7e15-5c7a-541d-843d-4cb5d68a42ab__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout-online__neg__cart__input-missing-required-sku_ids","cart-checkout-online__neg__cart__input-missing-required-sku_ids#reject"]` · `acceptance` `["read.context-online-6bcd83a298c8","cart-checkout-online#cart"]`
- **验收步骤** 提供 `sku_ids` → 执行 `proposeProposalCart` → 观察 `client-obligation-d75eb61062fcf031678d58784d6a014d204a866bcf9ce5e734d360f6f6105ed5`
- **停止条件** `854e7e15-5c7a-541d-843d-4cb5d68a42ab`
- **客户端义务** `client-obligation-d75eb61062fcf031678d58784d6a014d204a866bcf9ce5e734d360f6f6105ed5` · `c7ba9636-e235-5ef9-b04e-7f0214558855` · `after-action` · `request` · `proposeProposalCart` · `real-client` · 预期 `{"fields":{"sku_ids":["tea","cup"]},"forbidden":["basket_total_minor","expired_at","id","selected_skus","started_at"]}` · 来源 HTTP 义务 `read.context-online-6bcd83a298c8/cart-checkout-online%23cart/status`
- **待确认** `basket_total_minor`、`expired_at`、`id`、`selected_skus`、`sku_ids`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596"></a>

## 提交首轮报价，回应首轮询价

能力卡 [`cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596`](slices/cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596.json)

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e"></a>

### proposeProposalInitialQuotation

提交首轮报价

- **交互** `interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **关联任务** [`implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c`](tasks.md#implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c) · [`implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b`](tasks.md#implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b) · [`implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800`](tasks.md#implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800)
- **关联操作** `proposeProposalInitialQuotation`
- **来源** `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--98b526a3ab0b11eaef66e33f9805fb99e655b10b0a3887582d32f5bf4e91d701"></a>

#### `overdue-refund` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `overdue-refund/wholesale-order-wholesale%23initial/identity` · `overdue-refund/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `overdue-refund/wholesale-order-wholesale%23initial/link/curies` · `overdue-refund/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `overdue-refund/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `overdue-refund/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `overdue-refund/wholesale-order-wholesale%23initial/link/self` · `overdue-refund/wholesale-order-wholesale%23initial/location` · `overdue-refund/wholesale-order-wholesale%23initial/schema` · `overdue-refund/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e","overdue-refund","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["overdue-refund","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-39b6c23864d8e6fb93e8950836ec112f1b6f9859424370cdccd48c1bde24150f`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-39b6c23864d8e6fb93e8950836ec112f1b6f9859424370cdccd48c1bde24150f` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--e3bb7787e847e0ad4fa3519f97c00214d30a81905d1d78793164e6d92184bfaa"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/identity` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/link/self` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/location` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/schema` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e","read.context-purchases-e33271286f0c","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-7524879c25b13be0b23942a3c6f50318acf060ca79a2ec45bac71f3951ec7ab0`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-7524879c25b13be0b23942a3c6f50318acf060ca79a2ec45bac71f3951ec7ab0` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--40dc5b6c66ef1e30ba8c37761a926c337fb7bccfedc5ed2cedb782491b9d2a12"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/identity` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/location` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/schema` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e","read.context-wholesale-e33271286f0c","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-571f821da03609780ecf1ccf6e0aae2637d8d0109f55c4bc0d4035c90795ae9f`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-571f821da03609780ecf1ccf6e0aae2637d8d0109f55c4bc0d4035c90795ae9f` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e--5933812ee5fead1fafd97f5d99cbf0ed228cd385acf74e335c2b84a3e071c2fc"></a>

#### `wholesale-order` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `wholesale-order/wholesale-order-wholesale%23initial/identity` · `wholesale-order/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order/wholesale-order-wholesale%23initial/link/curies` · `wholesale-order/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `wholesale-order/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `wholesale-order/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `wholesale-order/wholesale-order-wholesale%23initial/link/self` · `wholesale-order/wholesale-order-wholesale%23initial/location` · `wholesale-order/wholesale-order-wholesale%23initial/schema` · `wholesale-order/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-06a1222b2e8e0cf03cdd12517e2858f922e06ed976768d7344f71d823bca571e","wholesale-order","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["wholesale-order","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-6f61a3d0b0a0e731074da2cdf7cdbbf23e5d22dd7834fa7185ff960d0227e493`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-6f61a3d0b0a0e731074da2cdf7cdbbf23e5d22dd7834fa7185ff960d0227e493` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55"></a>

### proposeProposalInitialQuotation

提交首轮报价

- **交互** `interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **关联任务** [`implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c`](tasks.md#implementation-task-178af8a1e4dd405e6350dc1099e93e766183d0314e9ad1569b4b57022742ec3c) · [`implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b`](tasks.md#implementation-task-e7c0b72905b21d157299d7191e2466904871e1a3080e12739925f6a7bcd6829b) · [`implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800`](tasks.md#implementation-task-710774212eb66b402c5fdfc5bb98e92394b65aed184f8287eabd9acc10370800)
- **关联操作** `proposeProposalInitialQuotation`
- **来源** `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated","wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor#reject"]`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.id` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.started_at` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.expired_at` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **结果** `accepted` · `bc73858b-3167-5fbc-ac3b-826934247dd2.unit_price_minor` · 来源 `service` · 详情读取 `route.read.bc73858b-3167-5fbc-ac3b-826934247dd2`
- **失败与恢复** `authorization` · `["wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated","wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor#reject"]` · input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55--b18d82b09956f65aa437bec423c8bd016eac8a8ca46b08badac06ee73e070a2e"></a>

#### `wholesale-order-wholesale` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `wholesale-order-wholesale/wholesale-order-wholesale%23initial/identity` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/link/curies` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/link/self` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/location` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/schema` · `wholesale-order-wholesale/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55","wholesale-order-wholesale","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated","wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["wholesale-order-wholesale","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-d391e0bdf1848107e1075c208efdd164a1c7cdff0a9c68d2606223ebe6b59971`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-d391e0bdf1848107e1075c208efdd164a1c7cdff0a9c68d2606223ebe6b59971` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order-wholesale/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-bc73858b-3167-5fbc-a-dfb5a70b87d254cb1da5f06f459e87dabde621feec13d6a1489ab135519f8596--interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55--b43dca4baeb2fa3c07b16bbe6bf077ff45db3bd28724b2723eca56fa64253b33"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#initial`

- **故事步骤** `wholesale-order-wholesale` · `initial`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalInitialQuotation` · `POST /inquiries/{inquiryId}/initial-quotations` · `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#initial#discover` 提供的当前关系 `ev:propose-initial-quotation` 进入
- **场景前置** `wholesale-order-wholesale#inquire` · `wholesale-order-wholesale#initial#discover`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_2_0`
- **用例请求值** `unit_price_minor` = `1100`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp` · `ev:rfps`
- **响应中不可用的关系** `ev:open-counter-inquiry`
- **详情读取** `readProposalInitialQuotation` · `GET /initial-quotations/{initialQuotationId}` · `#/paths/~1initial-quotations~1%7BinitialQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-69-6e-69-74-69-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `1100` · `caller`
- **HTTP 义务** `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/identity` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/link/curies` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/link/ev%3Aopen-counter-inquiry` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/link/ev%3Arfp` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/link/ev%3Arfps` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/link/self` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/location` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/schema` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/status`
- **客户端验收场景** `["interaction-64410ab72866b501731ac559e9a3c54828557eac280f076f4d2276521715aa55","read.context-wholesale-699913e541b4","wholesale-order-wholesale#initial"]` · `story` `wholesale-order-wholesale` `#/steps/1` · `implementation` `route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2` `#/paths/~1inquiries~1%7BinquiryId%7D~1initial-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated","wholesale-order-wholesale__http__initial__route.propose.bc73858b-3167-5fbc-ac3b-826934247dd2__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__initial__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["read.context-wholesale-699913e541b4","wholesale-order-wholesale#initial"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalInitialQuotation` → 观察 `client-obligation-2c09007477b34b41a20492164df441ce0a7cf891d8302ec5bc6e3c657e0d2df5`
- **停止条件** `bc73858b-3167-5fbc-ac3b-826934247dd2`
- **客户端义务** `client-obligation-2c09007477b34b41a20492164df441ce0a7cf891d8302ec5bc6e3c657e0d2df5` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalInitialQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":1100},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23initial/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27"></a>

## 提交终版报价，回应还价单

能力卡 [`cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27`](slices/cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27.json)

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d"></a>

### proposeProposalFinalQuotation

确认成交报价

- **交互** `interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **关联任务** [`implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a`](tasks.md#implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a) · [`implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14`](tasks.md#implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14) · [`implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425`](tasks.md#implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425)
- **关联操作** `proposeProposalFinalQuotation`
- **来源** `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--d3389abb36f56c0383c9e6b404a38e86aa6dedbf263ea196d8aefab26c15cdca"></a>

#### `overdue-refund` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `overdue-refund/wholesale-order-wholesale%23final/identity` · `overdue-refund/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `overdue-refund/wholesale-order-wholesale%23final/link/curies` · `overdue-refund/wholesale-order-wholesale%23final/link/ev%3Arfp` · `overdue-refund/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `overdue-refund/wholesale-order-wholesale%23final/link/self` · `overdue-refund/wholesale-order-wholesale%23final/location` · `overdue-refund/wholesale-order-wholesale%23final/schema` · `overdue-refund/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d","overdue-refund","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["overdue-refund","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-0db72f68c664fcad95a3ca0d2d7836a8c133d85249d2b4f9271913641d01201c`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-0db72f68c664fcad95a3ca0d2d7836a8c133d85249d2b4f9271913641d01201c` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--ee3033ce1475df843fde222eecce478986852e036dabd1a631c74b2fa87892b0"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/identity` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/link/ev%3Arfp` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/link/self` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/location` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/schema` · `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d","read.context-purchases-e33271286f0c","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-9f356ec4e7dafcc3a511231ba4d9ff22fbbca78181d991d7d1cbc7f346e4d0c5`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-9f356ec4e7dafcc3a511231ba4d9ff22fbbca78181d991d7d1cbc7f346e4d0c5` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--bb3516ecaed22acde4a837ec41000609201f88366d85c15965a896efbf32c434"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `overdue-refund_capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/identity` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/link/ev%3Arfp` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/location` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/schema` · `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d","read.context-wholesale-e33271286f0c","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-9e229706ced1a2a7375071beb3062c27257e302da20e182c98a37320ab8b6ccf`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-9e229706ced1a2a7375071beb3062c27257e302da20e182c98a37320ab8b6ccf` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d--befb52957d76e489caf9ef68e498b0bf4449ab88ba368d93d51a522b0bb9dcf5"></a>

#### `wholesale-order` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `wholesale-order/wholesale-order-wholesale%23final/identity` · `wholesale-order/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order/wholesale-order-wholesale%23final/link/curies` · `wholesale-order/wholesale-order-wholesale%23final/link/ev%3Arfp` · `wholesale-order/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `wholesale-order/wholesale-order-wholesale%23final/link/self` · `wholesale-order/wholesale-order-wholesale%23final/location` · `wholesale-order/wholesale-order-wholesale%23final/schema` · `wholesale-order/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-23b887f1d482833a4feaaaee3c949351dc4e3bd65ef1cf30368b76113021249d","wholesale-order","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["wholesale-order","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-052571a9bcc102ffef5e1955f7a702c6cf3b3e67303bf0971a5d0140a7826157`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-052571a9bcc102ffef5e1955f7a702c6cf3b3e67303bf0971a5d0140a7826157` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848"></a>

### proposeProposalFinalQuotation

确认成交报价

- **交互** `interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848`
- **角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **业务前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **关联任务** [`implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a`](tasks.md#implementation-task-270f8111e7cd68a1490c17c59c5916105c8302ee7372c43a33b9758a99ec613a) · [`implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14`](tasks.md#implementation-task-c42cbe4c3642af1ba13309d8b459d902533fccc57d961b1d6669204501433c14) · [`implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425`](tasks.md#implementation-task-4e32d1c4827c3b78603434c952b16c72ffcb454e17b0952cfa4c2cb302ec7425)
- **关联操作** `proposeProposalFinalQuotation`
- **来源** `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated","wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor#reject"]`
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.id` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.started_at` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.expired_at` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **结果** `accepted` · `caed3679-0cee-53a5-a97b-08410f5abe32.unit_price_minor` · 来源 `service` · 详情读取 `route.read.caed3679-0cee-53a5-a97b-08410f5abe32`
- **失败与恢复** `authorization` · `["wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated","wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `field` · `["wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor#reject"]` · input.missing\_required · 字段 `/unit_price_minor` · 停止当前操作

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848--926122bb58f89dec4e8c663ad62097877984e8eb6b93d622a1bb07e51df081e9"></a>

#### `wholesale-order-wholesale` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `wholesale-order-wholesale/wholesale-order-wholesale%23final/identity` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/link/curies` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/link/ev%3Arfp` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/link/self` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/location` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/schema` · `wholesale-order-wholesale/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848","wholesale-order-wholesale","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated","wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["wholesale-order-wholesale","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-33634f34a9dd51f63b76ffc87285f2a6e96135e1f2c1ca1544f94336ba827128`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-33634f34a9dd51f63b76ffc87285f2a6e96135e1f2c1ca1544f94336ba827128` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order-wholesale/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-propose-caed3679-0cee-53a5-a-05fb4408876cb5551cfb2ad6db36f5205092f9492adef4ddeb2d30711cd73b27--interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848--bb895c4591a4a457f93ddb7d9f400a7e85a0c34fd41422559fd7f64fc800a54e"></a>

#### `read.context-wholesale-699913e541b4` / `wholesale-order-wholesale#final`

- **故事步骤** `wholesale-order-wholesale` · `final`
- **执行角色** `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39`
- **入口操作** `proposeProposalFinalQuotation` · `POST /counter-inquiries/{inquiryId}/final-quotations` · `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post`
- **入口资格** 从 `wholesale-order-wholesale#final#discover` 提供的当前关系 `ev:propose-final-quotation` 进入
- **场景前置** `wholesale-order-wholesale#counter` · `wholesale-order-wholesale#final#discover`
- **资源绑定** `inquiryId` 来自 `wholesale-order-wholesale_capture_6_0`
- **用例请求值** `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-purchase-order`
- **详情读取** `readProposalFinalQuotation` · `GET /final-quotations/{finalQuotationId}` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D/get`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-2d-77-68-6f-6c-65-73-61-6c-65-23-66-69-6e-61-6c"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/identity` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/link/curies` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/link/ev%3Arfp` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/link/ev%3Asign-purchase-order` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/link/self` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/location` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/schema` · `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/status`
- **客户端验收场景** `["interaction-6c34c2247386270edf4e0cab2adca8299f96e247bf8488f4eb0096401d61a848","read.context-wholesale-699913e541b4","wholesale-order-wholesale#final"]` · `story` `wholesale-order-wholesale` `#/steps/3` · `implementation` `route.propose.caed3679-0cee-53a5-a97b-08410f5abe32` `#/paths/~1counter-inquiries~1%7BinquiryId%7D~1final-quotations/post` · `acceptance` `["wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated","wholesale-order-wholesale__http__final__route.propose.caed3679-0cee-53a5-a97b-08410f5abe32__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor","wholesale-order-wholesale__neg__final__input-missing-required-unit_price_minor#reject"]` · `acceptance` `["read.context-wholesale-699913e541b4","wholesale-order-wholesale#final"]`
- **验收步骤** 提供 `unit_price_minor` → 执行 `proposeProposalFinalQuotation` → 观察 `client-obligation-6d19821dc7be86bccd11049f2a1acedac2beae3e84f9f00116ac3c483aa3a0e2`
- **停止条件** `caed3679-0cee-53a5-a97b-08410f5abe32`
- **客户端义务** `client-obligation-6d19821dc7be86bccd11049f2a1acedac2beae3e84f9f00116ac3c483aa3a0e2` · `8dbeb348-0dc3-56e2-bfe8-5dcabd5a6a39` · `after-action` · `request` · `proposeProposalFinalQuotation` · `real-client` · 预期 `{"fields":{"unit_price_minor":950},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-699913e541b4/wholesale-order-wholesale%23final/status`
- **待确认** `expired_at`、`id`、`started_at`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53"></a>

## 发起签收请求，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53`](slices/cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53.json)

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56"></a>

### requestRequestReceipt

请签收

- **交互** `interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#sent`
- **关联任务** [`implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172`](tasks.md#implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172) · [`implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851`](tasks.md#implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851) · [`implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9`](tasks.md#implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9)
- **关联操作** `requestRequestReceipt`
- **来源** `story` `wholesale-order` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56--0af9995aec9acc058fa7c5cdfa8baa401bc669625d88ddf2c7e2a3dc68f4a1cd"></a>

#### `wholesale-order` / `wholesale-order#receive`

- **故事步骤** `wholesale-order` · `receive`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post`
- **入口资格** 从 `wholesale-order#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#sent`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-72-65-63-65-69-76-65"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `wholesale-order/wholesale-order%23receive/identity` · `wholesale-order/wholesale-order%23receive/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order%23receive/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23receive/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order%23receive/link/curies` · `wholesale-order/wholesale-order%23receive/link/ev%3Aconfirm-receipt` · `wholesale-order/wholesale-order%23receive/link/ev%3Acontract` · `wholesale-order/wholesale-order%23receive/link/self` · `wholesale-order/wholesale-order%23receive/location` · `wholesale-order/wholesale-order%23receive/schema` · `wholesale-order/wholesale-order%23receive/status`
- **客户端验收场景** `["interaction-782360f1bb72df0f3575832ebcd335d5dcfaf7ec1586f28248b26dfa79faca56","wholesale-order","wholesale-order#receive"]` · `story` `wholesale-order` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post` · `acceptance` `["wholesale-order","wholesale-order#receive"]`
- **验收步骤** 执行 `requestRequestReceipt` → 观察 `client-obligation-067480398966d57afd1cd0d17adbd2e024bb31f9d20af62031cfcc775e741ba4`
- **停止条件** `6a2fe91f-5d04-55bb-9639-48addee84653`
- **客户端义务** `client-obligation-067480398966d57afd1cd0d17adbd2e024bb31f9d20af62031cfcc775e741ba4` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23receive/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023"></a>

### requestRequestReceipt

请签收

- **交互** `interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign` · `cart-checkout#sent`
- **关联任务** [`implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172`](tasks.md#implementation-task-9e6159596f68326c363514d69ef790313123f3ffe1f9ce7258855efa7bde6172) · [`implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851`](tasks.md#implementation-task-da32e7425c13200fd4c056409656d01cf7068079e680104b59e6501fa9210851) · [`implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9`](tasks.md#implementation-task-75769db9ce6af37163bf909d76ec32db3bb995a8e36a5f517d4125133f3f1ca9)
- **关联操作** `requestRequestReceipt`
- **来源** `story` `cart-checkout` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post` · `acceptance` `["cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated","cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__receive__state-duplicate-singleton","cart-checkout__neg__receive__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.id` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.started_at` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **结果** `accepted` · `6a2fe91f-5d04-55bb-9639-48addee84653.expired_at` · 来源 `service` · 详情读取 `route.read.6a2fe91f-5d04-55bb-9639-48addee84653`
- **失败与恢复** `authorization` · `["cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated","cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__receive__state-duplicate-singleton","cart-checkout__neg__receive__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--ca9ad6a64ac024f37ff2ae121fe794e2f53ef682c00ce3e36dc249e4c1df534f"></a>

#### `cart-checkout` / `cart-checkout#receive`

- **故事步骤** `cart-checkout` · `receive`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout/cart-checkout%23receive/identity` · `cart-checkout/cart-checkout%23receive/json-equal/%24%5B%22expired_at%22%5D` · `cart-checkout/cart-checkout%23receive/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23receive/json-equal/%24%5B%22started_at%22%5D` · `cart-checkout/cart-checkout%23receive/link/curies` · `cart-checkout/cart-checkout%23receive/link/ev%3Aconfirm-receipt` · `cart-checkout/cart-checkout%23receive/link/ev%3Acontract` · `cart-checkout/cart-checkout%23receive/link/self` · `cart-checkout/cart-checkout%23receive/location` · `cart-checkout/cart-checkout%23receive/schema` · `cart-checkout/cart-checkout%23receive/status`
- **客户端验收场景** `["interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023","cart-checkout","cart-checkout#receive"]` · `story` `cart-checkout` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post` · `acceptance` `["cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated","cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__receive__state-duplicate-singleton","cart-checkout__neg__receive__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#receive"]`
- **验收步骤** 执行 `requestRequestReceipt` → 观察 `client-obligation-a6b7949ddcff362f28f73cc36245683f50d199c4f79fc4e22a9b0b9878f10077`
- **停止条件** `6a2fe91f-5d04-55bb-9639-48addee84653`
- **客户端义务** `client-obligation-a6b7949ddcff362f28f73cc36245683f50d199c4f79fc4e22a9b0b9878f10077` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23receive/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--cb70141ac7b3bffe6c2f0f2e085f5684b854ecc8a8023d27d06ebaaac3237ffc"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#receive`

- **故事步骤** `cart-checkout` · `receive`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23receive/identity` · `read.context-online-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22expired_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22started_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23receive/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23receive/link/ev%3Aconfirm-receipt` · `read.context-online-e021cafa7277/cart-checkout%23receive/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23receive/link/self` · `read.context-online-e021cafa7277/cart-checkout%23receive/location` · `read.context-online-e021cafa7277/cart-checkout%23receive/schema` · `read.context-online-e021cafa7277/cart-checkout%23receive/status`
- **客户端验收场景** `["interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023","read.context-online-e021cafa7277","cart-checkout#receive"]` · `story` `cart-checkout` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post` · `acceptance` `["cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated","cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__receive__state-duplicate-singleton","cart-checkout__neg__receive__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#receive"]`
- **验收步骤** 执行 `requestRequestReceipt` → 观察 `client-obligation-8d2db85bf3077394ae084136c3b127b9c28a053e5e7a6eec4af134a3646c7e9a`
- **停止条件** `6a2fe91f-5d04-55bb-9639-48addee84653`
- **客户端义务** `client-obligation-8d2db85bf3077394ae084136c3b127b9c28a053e5e7a6eec4af134a3646c7e9a` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23receive/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-6a2fe91f-5d04-55bb-9-51de79a76125257e1360921b4e783a27b030da85a7b9427afd6c083d216b1c53--interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023--6b104482f8bd82116750e55a317ae62b603510ac55ee95ca667c5e429b048b35"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#receive`

- **故事步骤** `cart-checkout` · `receive`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestReceipt` · `POST /purchase-orders/{contractId}/receipt` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post`
- **入口资格** 从 `cart-checkout#sent` 提供的当前关系 `ev:request-receipt` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#sent`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-receipt`
- **详情读取** `readRequestReceipt` · `GET /receipt-requests/{receiptRequestId}` · `#/paths/~1receipt-requests~1%7BreceiptRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.receipt-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-72-65-63-65-69-76-65"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23receive/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/link/ev%3Aconfirm-receipt` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/location` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23receive/status`
- **客户端验收场景** `["interaction-deb1dc641dbda9f72ef55f2faeda5f1fa012213260e9f37b88d1caaa25268023","read.context-purchases-e021cafa7277","cart-checkout#receive"]` · `story` `cart-checkout` `#/steps/5` · `implementation` `route.request.6a2fe91f-5d04-55bb-9639-48addee84653` `#/paths/~1purchase-orders~1%7BcontractId%7D~1receipt/post` · `acceptance` `["cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated","cart-checkout__http__receive__route.request.6a2fe91f-5d04-55bb-9639-48addee84653__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__receive__state-duplicate-singleton","cart-checkout__neg__receive__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#receive"]`
- **验收步骤** 执行 `requestRequestReceipt` → 观察 `client-obligation-3389dbc02b9f3d06935993254f82dadd6e502cc3fe331c29842258ad784d857b`
- **停止条件** `6a2fe91f-5d04-55bb-9639-48addee84653`
- **客户端义务** `client-obligation-3389dbc02b9f3d06935993254f82dadd6e502cc3fe331c29842258ad784d857b` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestReceipt` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23receive/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405"></a>

## 发起支付货款请求，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405`](slices/cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405.json)

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4"></a>

### requestRequestPayment

请支付

- **交互** `interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **关联任务** [`implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57`](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [`implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42`](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [`implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56`](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **关联操作** `requestRequestPayment`
- **来源** `story` `cart-checkout` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated","cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__pay__state-duplicate-singleton","cart-checkout__neg__pay__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **失败与恢复** `authorization` · `["cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated","cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__pay__state-duplicate-singleton","cart-checkout__neg__pay__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--ed4b58d0fe95efe62b0c0bea958bee21732fabe0b552733be4d9f2640f6daad3"></a>

#### `cart-checkout` / `cart-checkout#pay`

- **故事步骤** `cart-checkout` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout/cart-checkout%23pay/identity` · `cart-checkout/cart-checkout%23pay/json-equal/%24%5B%22expired_at%22%5D` · `cart-checkout/cart-checkout%23pay/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23pay/json-equal/%24%5B%22started_at%22%5D` · `cart-checkout/cart-checkout%23pay/link/curies` · `cart-checkout/cart-checkout%23pay/link/ev%3Aconfirm-payment` · `cart-checkout/cart-checkout%23pay/link/ev%3Acontract` · `cart-checkout/cart-checkout%23pay/link/self` · `cart-checkout/cart-checkout%23pay/location` · `cart-checkout/cart-checkout%23pay/schema` · `cart-checkout/cart-checkout%23pay/status`
- **客户端验收场景** `["interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4","cart-checkout","cart-checkout#pay"]` · `story` `cart-checkout` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated","cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__pay__state-duplicate-singleton","cart-checkout__neg__pay__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-53045fe771f099cf1ee1ad6975882b5b79bdf23ad30d89be38bec388956cc0fc`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-53045fe771f099cf1ee1ad6975882b5b79bdf23ad30d89be38bec388956cc0fc` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--796375e8e77d3c5d8e89fa77822e1e04c5262b1f244f837abc7e93d8f697e9df"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#pay`

- **故事步骤** `cart-checkout` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23pay/identity` · `read.context-online-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22expired_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22started_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23pay/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23pay/link/ev%3Aconfirm-payment` · `read.context-online-e021cafa7277/cart-checkout%23pay/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23pay/link/self` · `read.context-online-e021cafa7277/cart-checkout%23pay/location` · `read.context-online-e021cafa7277/cart-checkout%23pay/schema` · `read.context-online-e021cafa7277/cart-checkout%23pay/status`
- **客户端验收场景** `["interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4","read.context-online-e021cafa7277","cart-checkout#pay"]` · `story` `cart-checkout` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated","cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__pay__state-duplicate-singleton","cart-checkout__neg__pay__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-432dd4f65b9f8e159638655f42616e598f31608e6eb5c49e99f5944a375ec921`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-432dd4f65b9f8e159638655f42616e598f31608e6eb5c49e99f5944a375ec921` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4--61ba54c128683f58d12e1d92461d87d739c3520665b347a7ea0ab5f0c2cd6505"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#pay`

- **故事步骤** `cart-checkout` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `cart-checkout#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#pay#discover`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23pay/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/link/ev%3Aconfirm-payment` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/location` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23pay/status`
- **客户端验收场景** `["interaction-1bb646fb0b692b33ef39e14709cfb5c70a61448514425b5c77cc8b84d54692f4","read.context-purchases-e021cafa7277","cart-checkout#pay"]` · `story` `cart-checkout` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated","cart-checkout__http__pay__route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__pay__state-duplicate-singleton","cart-checkout__neg__pay__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-90d19916d4734f0898b972bac577dd97c24429a247107c56636583a798f02d42`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-90d19916d4734f0898b972bac577dd97c24429a247107c56636583a798f02d42` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487"></a>

### requestRequestPayment

请支付

- **交互** `interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **关联任务** [`implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57`](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [`implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42`](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [`implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56`](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **关联操作** `requestRequestPayment`
- **来源** `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487--4d6047dc0aa16bbaf0b55c385f4f93f2082978c950f44b8bdd1c1471f4e017b0"></a>

#### `wholesale-order` / `wholesale-order#pay`

- **故事步骤** `wholesale-order` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `wholesale-order/wholesale-order%23pay/identity` · `wholesale-order/wholesale-order%23pay/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order%23pay/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23pay/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order%23pay/link/curies` · `wholesale-order/wholesale-order%23pay/link/ev%3Aconfirm-payment` · `wholesale-order/wholesale-order%23pay/link/ev%3Acontract` · `wholesale-order/wholesale-order%23pay/link/self` · `wholesale-order/wholesale-order%23pay/location` · `wholesale-order/wholesale-order%23pay/schema` · `wholesale-order/wholesale-order%23pay/status`
- **客户端验收场景** `["interaction-5eea71054a39db36d1e0aa6e5945630caf5200938ad161df96e48b1832496487","wholesale-order","wholesale-order#pay"]` · `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["wholesale-order","wholesale-order#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-77f34bed59830a6a5e8d2efba91f9139824faf3e0c8af6e044401a1f556578bb`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-77f34bed59830a6a5e8d2efba91f9139824faf3e0c8af6e044401a1f556578bb` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53"></a>

### requestRequestPayment

请支付

- **交互** `interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53`
- **角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **业务前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **关联任务** [`implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57`](tasks.md#implementation-task-dbf0ce778de464f0956fb3602f021f90be8d625a804360162ba125df62014d57) · [`implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42`](tasks.md#implementation-task-229e033438987ccdbfef3718a529f992eafefeb359b04f36d65c0d29ade51f42) · [`implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56`](tasks.md#implementation-task-a398c7dda923ce79a9ae9840cb4faf0bd3fc1925cd849ed60a23af9ea7046f56)
- **关联操作** `requestRequestPayment`
- **来源** `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.id` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.started_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **结果** `accepted` · `c9ffb4af-49c8-5844-9ab2-7b73994fd8af.expired_at` · 来源 `service` · 详情读取 `route.read.c9ffb4af-49c8-5844-9ab2-7b73994fd8af`

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--4a123922a5fb819bd3c76e216927f67c2e3a2a9dc46252f4cd905a50e5496a12"></a>

#### `overdue-refund` / `wholesale-order#pay`

- **故事步骤** `wholesale-order` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `overdue-refund/wholesale-order%23pay/identity` · `overdue-refund/wholesale-order%23pay/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order%23pay/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order%23pay/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order%23pay/link/curies` · `overdue-refund/wholesale-order%23pay/link/ev%3Aconfirm-payment` · `overdue-refund/wholesale-order%23pay/link/ev%3Acontract` · `overdue-refund/wholesale-order%23pay/link/self` · `overdue-refund/wholesale-order%23pay/location` · `overdue-refund/wholesale-order%23pay/schema` · `overdue-refund/wholesale-order%23pay/status`
- **客户端验收场景** `["interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53","overdue-refund","wholesale-order#pay"]` · `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["overdue-refund","wholesale-order#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-18b3e0a933692276942effd0e5ebf707c0162f9a83fe526ff112a27c9846d8cb`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-18b3e0a933692276942effd0e5ebf707c0162f9a83fe526ff112a27c9846d8cb` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--54181dc49fae06f1b7cc30d84da303c74070f4fb8bf60455cf53e6035699d9a7"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#pay`

- **故事步骤** `wholesale-order` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order%23pay/identity` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/link/ev%3Aconfirm-payment` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/link/ev%3Acontract` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/link/self` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/location` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/schema` · `read.context-purchases-e33271286f0c/wholesale-order%23pay/status`
- **客户端验收场景** `["interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53","read.context-purchases-e33271286f0c","wholesale-order#pay"]` · `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-b52568efbbefab513a17a84d4c89446813d312281dc110b35d4f756e37d4e852`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-b52568efbbefab513a17a84d4c89446813d312281dc110b35d4f756e37d4e852` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-c9ffb4af-49c8-5844-9-0a733daad60ec9d36ebe625b20b8a562ba7d3e49c814d2f018ae63fe21baf405--interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53--20bb9128665b94aea6108b8dc4341639ce85d51c0d6c6f4f8ba2fe7f73cef66f"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#pay`

- **故事步骤** `wholesale-order` · `pay`
- **执行角色** `59a508ab-7eb2-532e-996f-6de929a06d52`
- **入口操作** `requestRequestPayment` · `POST /purchase-orders/{contractId}/payment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post`
- **入口资格** 从 `wholesale-order#pay#discover` 提供的当前关系 `ev:request-payment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#pay#discover`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-payment`
- **详情读取** `readRequestPayment` · `GET /payment-requests/{paymentRequestId}` · `#/paths/~1payment-requests~1%7BpaymentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-70-61-79"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order%23pay/identity` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/link/ev%3Aconfirm-payment` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/link/ev%3Acontract` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/location` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/schema` · `read.context-wholesale-e33271286f0c/wholesale-order%23pay/status`
- **客户端验收场景** `["interaction-c2ff4ac231f6684bb0c1be7e46df3e8c3d9566a693b9b9b46cb6c2e9b3328a53","read.context-wholesale-e33271286f0c","wholesale-order#pay"]` · `story` `wholesale-order` `#/steps/1` · `implementation` `route.request.c9ffb4af-49c8-5844-9ab2-7b73994fd8af` `#/paths/~1purchase-orders~1%7BcontractId%7D~1payment/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order#pay"]`
- **验收步骤** 执行 `requestRequestPayment` → 观察 `client-obligation-985ff3409a7304501a5a081d7bd5ebf2187fd55c820901d52f4059ce644494ec`
- **停止条件** `c9ffb4af-49c8-5844-9ab2-7b73994fd8af`
- **客户端义务** `client-obligation-985ff3409a7304501a5a081d7bd5ebf2187fd55c820901d52f4059ce644494ec` · `59a508ab-7eb2-532e-996f-6de929a06d52` · `after-action` · `request` · `requestRequestPayment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order%23pay/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf"></a>

## 发起发货请求，开启一个有截止时间的履约窗口

能力卡 [`cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf`](slices/cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf.json)

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578"></a>

### requestRequestShipment

要求发货

- **交互** `interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#sign` · `wholesale-order#paid`
- **关联任务** [`implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc`](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [`implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb`](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [`implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c`](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **关联操作** `requestRequestShipment`
- **来源** `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--46cd0ab97ecaa68aead65faec85706480a2d37f0e12570c0b3979eb5b4ef9e75"></a>

#### `overdue-refund` / `wholesale-order#ship`

- **故事步骤** `wholesale-order` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `overdue-refund/wholesale-order%23ship/identity` · `overdue-refund/wholesale-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `overdue-refund/wholesale-order%23ship/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `overdue-refund/wholesale-order%23ship/link/curies` · `overdue-refund/wholesale-order%23ship/link/ev%3Acompensate-refund` · `overdue-refund/wholesale-order%23ship/link/ev%3Aconfirm-shipment` · `overdue-refund/wholesale-order%23ship/link/ev%3Acontract` · `overdue-refund/wholesale-order%23ship/link/self` · `overdue-refund/wholesale-order%23ship/location` · `overdue-refund/wholesale-order%23ship/schema` · `overdue-refund/wholesale-order%23ship/status`
- **客户端验收场景** `["interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578","overdue-refund","wholesale-order#ship"]` · `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["overdue-refund","wholesale-order#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-222ace499754184209df88b38b1c5f329114ac8d284e3c8a8d5b12c4ecd89230`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-222ace499754184209df88b38b1c5f329114ac8d284e3c8a8d5b12c4ecd89230` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--f7fc5b1eed40cf3aeb4b4b471f4a2e7f7b3d60dfd1004283bdafbbe83f7d2187"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#ship`

- **故事步骤** `wholesale-order` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order%23ship/identity` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/link/ev%3Acompensate-refund` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/link/ev%3Aconfirm-shipment` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/link/ev%3Acontract` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/link/self` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/location` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/schema` · `read.context-purchases-e33271286f0c/wholesale-order%23ship/status`
- **客户端验收场景** `["interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578","read.context-purchases-e33271286f0c","wholesale-order#ship"]` · `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-35595458d4a049071f43ee68e1c39b92fddb6cebbbaac61bb6d93b0d8998c13a`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-35595458d4a049071f43ee68e1c39b92fddb6cebbbaac61bb6d93b0d8998c13a` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578--e2bbb7ad57879e2dab8ce709130f778f7a3003c03e7f581be286a2681d1881de"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#ship`

- **故事步骤** `wholesale-order` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `overdue-refund_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order%23ship/identity` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/link/ev%3Acompensate-refund` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/link/ev%3Aconfirm-shipment` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/link/ev%3Acontract` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/location` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/schema` · `read.context-wholesale-e33271286f0c/wholesale-order%23ship/status`
- **客户端验收场景** `["interaction-0d1a9a1af25fe36dc7c1558b3536338a046358ba68efd15d181bfd0866e81578","read.context-wholesale-e33271286f0c","wholesale-order#ship"]` · `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-98f0da5402e7105cbfec6919b373ebbcbbd273bc204371e5de67f9b7f3fedcbf`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-98f0da5402e7105cbfec6919b373ebbcbbd273bc204371e5de67f9b7f3fedcbf` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62"></a>

### requestRequestShipment

要求发货

- **交互** `interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `cart-checkout#sign` · `cart-checkout#paid`
- **关联任务** [`implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc`](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [`implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb`](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [`implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c`](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **关联操作** `requestRequestShipment`
- **来源** `story` `cart-checkout` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated","cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__ship__state-duplicate-singleton","cart-checkout__neg__ship__state-duplicate-singleton#reject"]`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **失败与恢复** `authorization` · `["cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated","cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作
- **失败与恢复** `conflict` · `["cart-checkout__neg__ship__state-duplicate-singleton","cart-checkout__neg__ship__state-duplicate-singleton#reject"]` · state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--38489aafc54b0e36b6599b59e3aea945a744dd69da26115957b50ab6446fe202"></a>

#### `cart-checkout` / `cart-checkout#ship`

- **故事步骤** `cart-checkout` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout/cart-checkout%23ship/identity` · `cart-checkout/cart-checkout%23ship/json-equal/%24%5B%22expired_at%22%5D` · `cart-checkout/cart-checkout%23ship/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23ship/json-equal/%24%5B%22started_at%22%5D` · `cart-checkout/cart-checkout%23ship/link/curies` · `cart-checkout/cart-checkout%23ship/link/ev%3Acompensate-refund` · `cart-checkout/cart-checkout%23ship/link/ev%3Aconfirm-shipment` · `cart-checkout/cart-checkout%23ship/link/ev%3Acontract` · `cart-checkout/cart-checkout%23ship/link/self` · `cart-checkout/cart-checkout%23ship/location` · `cart-checkout/cart-checkout%23ship/schema` · `cart-checkout/cart-checkout%23ship/status`
- **客户端验收场景** `["interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62","cart-checkout","cart-checkout#ship"]` · `story` `cart-checkout` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated","cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__ship__state-duplicate-singleton","cart-checkout__neg__ship__state-duplicate-singleton#reject"]` · `acceptance` `["cart-checkout","cart-checkout#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-b148f26e27cd5098b896d7d9babaa711b3bf8d74d37086935573c1e7e87e46cf`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-b148f26e27cd5098b896d7d9babaa711b3bf8d74d37086935573c1e7e87e46cf` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--6c0776864f5b73718ca9e2dfdcec2094fba275a5c7cd547f07c2d4a302d20aa3"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#ship`

- **故事步骤** `cart-checkout` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23ship/identity` · `read.context-online-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23ship/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23ship/link/ev%3Acompensate-refund` · `read.context-online-e021cafa7277/cart-checkout%23ship/link/ev%3Aconfirm-shipment` · `read.context-online-e021cafa7277/cart-checkout%23ship/link/ev%3Acontract` · `read.context-online-e021cafa7277/cart-checkout%23ship/link/self` · `read.context-online-e021cafa7277/cart-checkout%23ship/location` · `read.context-online-e021cafa7277/cart-checkout%23ship/schema` · `read.context-online-e021cafa7277/cart-checkout%23ship/status`
- **客户端验收场景** `["interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62","read.context-online-e021cafa7277","cart-checkout#ship"]` · `story` `cart-checkout` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated","cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__ship__state-duplicate-singleton","cart-checkout__neg__ship__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-ae48d0371dba575256aa7646739c95e69bf797780d3b97166e9b75bc0f752fc7`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-ae48d0371dba575256aa7646739c95e69bf797780d3b97166e9b75bc0f752fc7` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62--49c86a2f0aff3a32843b25080056fc0b717371b7bf2f1da51bcd7a50dc2d81f3"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#ship`

- **故事步骤** `cart-checkout` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `cart-checkout#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `cart-checkout#sign` · `cart-checkout#paid`
- **资源绑定** `contractId` 来自 `cart-checkout_capture_5_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23ship/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22expired_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/json-equal/%24%5B%22started_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/link/ev%3Acompensate-refund` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/link/ev%3Aconfirm-shipment` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/link/ev%3Acontract` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/location` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23ship/status`
- **客户端验收场景** `["interaction-26611dca926f7d4c494ef5f2e5ed13634a414f96ca71e2b90cd56c8a16faac62","read.context-purchases-e021cafa7277","cart-checkout#ship"]` · `story` `cart-checkout` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated","cart-checkout__http__ship__route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout__neg__ship__state-duplicate-singleton","cart-checkout__neg__ship__state-duplicate-singleton#reject"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-87faca6b2149ac831732c9faadec8e17211624752b11ea3cac1c9d1d48c45d50`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-87faca6b2149ac831732c9faadec8e17211624752b11ea3cac1c9d1d48c45d50` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051"></a>

### requestRequestShipment

要求发货

- **交互** `interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051`
- **角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **业务前置** `wholesale-order#sign` · `wholesale-order#paid`
- **关联任务** [`implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc`](tasks.md#implementation-task-003f7ca41ba2dfc3a304052fa63cc915c0858a2bb293c6629154d04745cc76bc) · [`implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb`](tasks.md#implementation-task-c8b4f35c693c1186c7de8b6b91daea67bef5198d2d274938d9853d6fae8b50cb) · [`implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c`](tasks.md#implementation-task-7db21a4c34f95ff3b4d1f175f8f02232e27fb2c24be28e7dda76d47ade2e7a6c)
- **关联操作** `requestRequestShipment`
- **来源** `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · 选填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.id` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.started_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **结果** `accepted` · `e8b2ae2b-b0e5-5efa-8267-de912f8c796c.expired_at` · 来源 `service` · 详情读取 `route.read.e8b2ae2b-b0e5-5efa-8267-de912f8c796c`

<a id="cap-write-route-request-e8b2ae2b-b0e5-5efa-8-f3a5b7c9f442c600f5971125efbdb91c1414a64ce52a907de6503e3575753bbf--interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051--a182102fe4b5fc703db2fc84fe11a5a0ffcaf2d25d3d508e5c3e2a65265eeaae"></a>

#### `wholesale-order` / `wholesale-order#ship`

- **故事步骤** `wholesale-order` · `ship`
- **执行角色** `a7a243b8-7207-5c83-8243-f3fd17caa3c7`
- **入口操作** `requestRequestShipment` · `POST /purchase-orders/{contractId}/shipment` · `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post`
- **入口资格** 从 `wholesale-order#paid` 提供的当前关系 `ev:request-shipment` 进入
- **场景前置** `wholesale-order#sign` · `wholesale-order#paid`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:compensate-refund` · `ev:confirm-shipment`
- **详情读取** `readRequestShipment` · `GET /shipment-requests/{shipmentRequestId}` · `#/paths/~1shipment-requests~1%7BshipmentRequestId%7D/get`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.shipment-completed` · `open` → `breached` · `on_deadline` · `rule.shipment-overdue`
- **可读取的响应事实** `$["expired_at"]` = `"2026-04-04T09:00:00Z"` · `derived` · `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-68-69-70"` · `service-id` · `$["started_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `wholesale-order/wholesale-order%23ship/identity` · `wholesale-order/wholesale-order%23ship/json-equal/%24%5B%22expired_at%22%5D` · `wholesale-order/wholesale-order%23ship/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23ship/json-equal/%24%5B%22started_at%22%5D` · `wholesale-order/wholesale-order%23ship/link/curies` · `wholesale-order/wholesale-order%23ship/link/ev%3Acompensate-refund` · `wholesale-order/wholesale-order%23ship/link/ev%3Aconfirm-shipment` · `wholesale-order/wholesale-order%23ship/link/ev%3Acontract` · `wholesale-order/wholesale-order%23ship/link/self` · `wholesale-order/wholesale-order%23ship/location` · `wholesale-order/wholesale-order%23ship/schema` · `wholesale-order/wholesale-order%23ship/status`
- **客户端验收场景** `["interaction-c544d5c805133a737a7ca57d3969de3fa4d173207790fa31d7c43a74a7bb7051","wholesale-order","wholesale-order#ship"]` · `story` `wholesale-order` `#/steps/3` · `implementation` `route.request.e8b2ae2b-b0e5-5efa-8267-de912f8c796c` `#/paths/~1purchase-orders~1%7BcontractId%7D~1shipment/post` · `acceptance` `["wholesale-order","wholesale-order#ship"]`
- **验收步骤** 执行 `requestRequestShipment` → 观察 `client-obligation-f9833cd05816f7558ee9486ebae870d9e0568c661478fe1274a5845c1e5d378a`
- **停止条件** `e8b2ae2b-b0e5-5efa-8267-de912f8c796c`
- **客户端义务** `client-obligation-f9833cd05816f7558ee9486ebae870d9e0568c661478fe1274a5845c1e5d378a` · `a7a243b8-7207-5c83-8243-f3fd17caa3c7` · `after-action` · `request` · `requestRequestShipment` · `real-client` · 预期 `{"fields":{},"forbidden":["expired_at","id","started_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23ship/status`
- **待确认** `expired_at`、`id`、`started_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621"></a>

## 接受购物车组合报价并签署采购订单合同

能力卡 [`cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621`](slices/cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621.json)

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b"></a>

### sign-from-proposal.cartContractPurchaseOrder

接受组合报价并签约

- **交互** `interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b`
- **角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **业务前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **关联任务** [`implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23`](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [`implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c`](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [`implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a`](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **关联操作** `sign-from-proposal.cartContractPurchaseOrder`
- **来源** `story` `cart-checkout` `#/steps/0` · `implementation` `route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post` · `acceptance` `["cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]`
- **输入责任** `sku` · `user` · `id` · 可写 · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `selected_skus` · `user` · `list` · 可写 · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **失败与恢复** `authorization` · `["cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--73b0c31a6a268833843a0f137c39a852252ca02caff28935c94ca7ed632b21d1"></a>

#### `cart-checkout` / `cart-checkout#sign`

- **故事步骤** `cart-checkout` · `sign`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders` · `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `capture_3_0`
- **用例请求值** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `caller` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `caller` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `cart-checkout/cart-checkout%23sign/identity` · `cart-checkout/cart-checkout%23sign/json-equal/%24%5B%22basket_total_minor%22%5D` · `cart-checkout/cart-checkout%23sign/json-equal/%24%5B%22id%22%5D` · `cart-checkout/cart-checkout%23sign/json-equal/%24%5B%22selected_skus%22%5D` · `cart-checkout/cart-checkout%23sign/json-equal/%24%5B%22signed_at%22%5D` · `cart-checkout/cart-checkout%23sign/link/curies` · `cart-checkout/cart-checkout%23sign/link/ev%3Aproposal` · `cart-checkout/cart-checkout%23sign/link/ev%3Arequest-payment` · `cart-checkout/cart-checkout%23sign/link/ev%3Arequest-receipt` · `cart-checkout/cart-checkout%23sign/link/ev%3Arequest-shipment` · `cart-checkout/cart-checkout%23sign/link/ev%3Asubject` · `cart-checkout/cart-checkout%23sign/link/self` · `cart-checkout/cart-checkout%23sign/location` · `cart-checkout/cart-checkout%23sign/schema` · `cart-checkout/cart-checkout%23sign/status`
- **客户端验收场景** `["interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b","cart-checkout","cart-checkout#sign"]` · `story` `cart-checkout` `#/steps/0` · `implementation` `route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post` · `acceptance` `["cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · `acceptance` `["cart-checkout","cart-checkout#sign"]`
- **验收步骤** 提供 `basket_total_minor` → 提供 `selected_skus` → 执行 `sign-from-proposal.cartContractPurchaseOrder` → 观察 `client-obligation-3e6965e7ae70d6c556cfeb93d849dfab0e88340f74cd0a2f758e04c22e832aaa`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-3e6965e7ae70d6c556cfeb93d849dfab0e88340f74cd0a2f758e04c22e832aaa` · `2d4845b0-fda5-59af-8691-7f710791e112` · `after-action` · `request` · `sign-from-proposal.cartContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"basket_total_minor":1800,"selected_skus":["tea","cup"]},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `cart-checkout/cart-checkout%23sign/status`
- **待确认** `basket_total_minor`、`id`、`selected_skus`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--e3b64a445fa8e1207390de1bfc071b1117c45b535d1d70f93c0bb152d2a68b4a"></a>

#### `read.context-online-e021cafa7277` / `cart-checkout#sign`

- **故事步骤** `cart-checkout` · `sign`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders` · `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **用例请求值** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `caller` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `caller` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-online-e021cafa7277/cart-checkout%23sign/identity` · `read.context-online-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/curies` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/ev%3Aproposal` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-payment` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-receipt` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-shipment` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/ev%3Asubject` · `read.context-online-e021cafa7277/cart-checkout%23sign/link/self` · `read.context-online-e021cafa7277/cart-checkout%23sign/location` · `read.context-online-e021cafa7277/cart-checkout%23sign/schema` · `read.context-online-e021cafa7277/cart-checkout%23sign/status`
- **客户端验收场景** `["interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b","read.context-online-e021cafa7277","cart-checkout#sign"]` · `story` `cart-checkout` `#/steps/0` · `implementation` `route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post` · `acceptance` `["cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · `acceptance` `["read.context-online-e021cafa7277","cart-checkout#sign"]`
- **验收步骤** 提供 `basket_total_minor` → 提供 `selected_skus` → 执行 `sign-from-proposal.cartContractPurchaseOrder` → 观察 `client-obligation-3f76e3af51f9cd2d9d8a02e94cac45a8d2522c9eb90cd6e25b9fc9abd1b489bb`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-3f76e3af51f9cd2d9d8a02e94cac45a8d2522c9eb90cd6e25b9fc9abd1b489bb` · `2d4845b0-fda5-59af-8691-7f710791e112` · `after-action` · `request` · `sign-from-proposal.cartContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"basket_total_minor":1800,"selected_skus":["tea","cup"]},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `read.context-online-e021cafa7277/cart-checkout%23sign/status`
- **待确认** `basket_total_minor`、`id`、`selected_skus`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b--23bea70ca5c504092e9c4a52bdafcafd04951dbc09703cec30f3ba8ff8d9a42b"></a>

#### `read.context-purchases-e021cafa7277` / `cart-checkout#sign`

- **故事步骤** `cart-checkout` · `sign`
- **执行角色** `2d4845b0-fda5-59af-8691-7f710791e112`
- **入口操作** `sign-from-proposal.cartContractPurchaseOrder` · `POST /carts/{cartId}/purchase-orders` · `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post`
- **入口资格** 从 `cart-checkout#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `cart-checkout-online#cart` · `cart-checkout#sign#discover`
- **资源绑定** `cartId` 来自 `cart-checkout_capture_3_0`
- **用例请求值** `basket_total_minor` = `1800` · `selected_skus` = `["tea","cup"]`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["basket_total_minor"]` = `1800` · `caller` · `$["id"]` = `"story-63-61-72-74-2d-63-68-65-63-6b-6f-75-74-23-73-69-67-6e"` · `service-id` · `$["selected_skus"]` = `["tea","cup"]` · `caller` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time`
- **HTTP 义务** `read.context-purchases-e021cafa7277/cart-checkout%23sign/identity` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22basket_total_minor%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22selected_skus%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/curies` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/ev%3Aproposal` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-payment` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-receipt` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/ev%3Arequest-shipment` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/ev%3Asubject` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/link/self` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/location` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/schema` · `read.context-purchases-e021cafa7277/cart-checkout%23sign/status`
- **客户端验收场景** `["interaction-05f089f62d3cb5dc5132b9d988fac97e97fbf4396e47012e2fe6277b3c5a886b","read.context-purchases-e021cafa7277","cart-checkout#sign"]` · `story` `cart-checkout` `#/steps/0` · `implementation` `route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1carts~1%7BcartId%7D~1purchase-orders/post` · `acceptance` `["cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","cart-checkout__http__sign__route.sign-from-854e7e15-5c7a-541d-843d-4cb5d68a42ab.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · `acceptance` `["read.context-purchases-e021cafa7277","cart-checkout#sign"]`
- **验收步骤** 提供 `basket_total_minor` → 提供 `selected_skus` → 执行 `sign-from-proposal.cartContractPurchaseOrder` → 观察 `client-obligation-6c10be3dc593795f7a3af9adb5f3d90ef985662c27b24e4c67d1cb97883f9e2a`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-6c10be3dc593795f7a3af9adb5f3d90ef985662c27b24e4c67d1cb97883f9e2a` · `2d4845b0-fda5-59af-8691-7f710791e112` · `after-action` · `request` · `sign-from-proposal.cartContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"basket_total_minor":1800,"selected_skus":["tea","cup"]},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `read.context-purchases-e021cafa7277/cart-checkout%23sign/status`
- **待确认** `basket_total_minor`、`id`、`selected_skus`、`signed_at` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013"></a>

### sign-from-proposal.final-quotationContractPurchaseOrder

接受终版报价并签约

- **交互** `interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **关联任务** [`implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23`](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [`implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c`](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [`implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a`](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **关联操作** `sign-from-proposal.final-quotationContractPurchaseOrder`
- **来源** `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post` · `acceptance` `["wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]`
- **输入责任** `sku` · `user` · `id` · 可写 · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `selected_skus` · `user` · `list` · 可写 · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **失败与恢复** `authorization` · `["wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · auth.unauthenticated · 停止当前操作

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013--3720d54437edc64b72f61c7beeebd9b6bc39912f5fbdbaeb3de13b183d861fe4"></a>

#### `wholesale-order` / `wholesale-order#sign`

- **故事步骤** `wholesale-order` · `sign`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `capture_8_0`
- **用例请求值** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `service-id` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["sku"]` = `"tea"` · `caller` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `wholesale-order/wholesale-order%23sign/identity` · `wholesale-order/wholesale-order%23sign/json-equal/%24%5B%22id%22%5D` · `wholesale-order/wholesale-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `wholesale-order/wholesale-order%23sign/json-equal/%24%5B%22sku%22%5D` · `wholesale-order/wholesale-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `wholesale-order/wholesale-order%23sign/link/curies` · `wholesale-order/wholesale-order%23sign/link/ev%3Aproposal` · `wholesale-order/wholesale-order%23sign/link/ev%3Arequest-payment` · `wholesale-order/wholesale-order%23sign/link/ev%3Arequest-receipt` · `wholesale-order/wholesale-order%23sign/link/ev%3Arequest-shipment` · `wholesale-order/wholesale-order%23sign/link/ev%3Asubject` · `wholesale-order/wholesale-order%23sign/link/self` · `wholesale-order/wholesale-order%23sign/location` · `wholesale-order/wholesale-order%23sign/schema` · `wholesale-order/wholesale-order%23sign/status`
- **客户端验收场景** `["interaction-28b7d72ad427ed22bde5e99bc8d6a626dc0ed8eff6f9a4957a34a191af5fa013","wholesale-order","wholesale-order#sign"]` · `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post` · `acceptance` `["wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated","wholesale-order__http__sign__route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c__auth-unauthenticated#check"]` · `acceptance` `["wholesale-order","wholesale-order#sign"]`
- **验收步骤** 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.final-quotationContractPurchaseOrder` → 观察 `client-obligation-21149fdfc92ec01f4c9b908286a2b8c71caaf8f639da73429cbc4a30e805be3e`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-21149fdfc92ec01f4c9b908286a2b8c71caaf8f639da73429cbc4a30e805be3e` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `sign-from-proposal.final-quotationContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"sku":"tea","unit_price_minor":950},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `wholesale-order/wholesale-order%23sign/status`
- **待确认** `id`、`signed_at`、`sku`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db"></a>

### sign-from-proposal.final-quotationContractPurchaseOrder

接受终版报价并签约

- **交互** `interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db`
- **角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **业务前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **关联任务** [`implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23`](tasks.md#implementation-task-b7da5af508453c27ff5e7bbcd15614d9a5ffd5e31d88d7b53c3ee2a25afaae23) · [`implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c`](tasks.md#implementation-task-f8efdd999480238465735fdd9528774ae13f104e3ce228b1cf0d7a9269e5f10c) · [`implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a`](tasks.md#implementation-task-9359d7b85bc66fa3d352ba412e0446e7beb64b0e877ee8a75d244a1ffc033e8a)
- **关联操作** `sign-from-proposal.final-quotationContractPurchaseOrder`
- **来源** `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post`
- **输入责任** `sku` · `user` · `id` · 可写 · 选填
- **输入责任** `unit_price_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `selected_skus` · `user` · `list` · 可写 · 选填
- **输入责任** `basket_total_minor` · `user` · `int` · 可写 · 选填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · 选填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · 选填 · service-id
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.id` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.signed_at` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.sku` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.unit_price_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.selected_skus` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **结果** `accepted` · `9eb1434d-9d8d-5b54-8fb7-931fe424b16c.basket_total_minor` · 来源 `service` · 详情读取 `route.read.9eb1434d-9d8d-5b54-8fb7-931fe424b16c`

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--bf51d3c78d5fbea4c648e5ad56409da6e2a8d1f53f4160c9a45c376b250841b1"></a>

#### `overdue-refund` / `wholesale-order#sign`

- **故事步骤** `wholesale-order` · `sign`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `capture_8_0`
- **用例请求值** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `service-id` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["sku"]` = `"tea"` · `caller` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `overdue-refund/wholesale-order%23sign/identity` · `overdue-refund/wholesale-order%23sign/json-equal/%24%5B%22id%22%5D` · `overdue-refund/wholesale-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `overdue-refund/wholesale-order%23sign/json-equal/%24%5B%22sku%22%5D` · `overdue-refund/wholesale-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `overdue-refund/wholesale-order%23sign/link/curies` · `overdue-refund/wholesale-order%23sign/link/ev%3Aproposal` · `overdue-refund/wholesale-order%23sign/link/ev%3Arequest-payment` · `overdue-refund/wholesale-order%23sign/link/ev%3Arequest-receipt` · `overdue-refund/wholesale-order%23sign/link/ev%3Arequest-shipment` · `overdue-refund/wholesale-order%23sign/link/ev%3Asubject` · `overdue-refund/wholesale-order%23sign/link/self` · `overdue-refund/wholesale-order%23sign/location` · `overdue-refund/wholesale-order%23sign/schema` · `overdue-refund/wholesale-order%23sign/status`
- **客户端验收场景** `["interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db","overdue-refund","wholesale-order#sign"]` · `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post` · `acceptance` `["overdue-refund","wholesale-order#sign"]`
- **验收步骤** 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.final-quotationContractPurchaseOrder` → 观察 `client-obligation-51b4510c2ea3fe4cac740e51d8076c4de859499f111f4c16ed8ee8675fcbe500`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-51b4510c2ea3fe4cac740e51d8076c4de859499f111f4c16ed8ee8675fcbe500` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `sign-from-proposal.final-quotationContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"sku":"tea","unit_price_minor":950},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `overdue-refund/wholesale-order%23sign/status`
- **待确认** `id`、`signed_at`、`sku`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--31759774008746ce3b77f2c2031a694a8d11ba7fbeb69fcb1c3cca85b543ed8f"></a>

#### `read.context-purchases-e33271286f0c` / `wholesale-order#sign`

- **故事步骤** `wholesale-order` · `sign`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **用例请求值** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `service-id` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["sku"]` = `"tea"` · `caller` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `read.context-purchases-e33271286f0c/wholesale-order%23sign/identity` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22sku%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/curies` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/ev%3Aproposal` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-payment` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-receipt` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-shipment` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/ev%3Asubject` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/link/self` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/location` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/schema` · `read.context-purchases-e33271286f0c/wholesale-order%23sign/status`
- **客户端验收场景** `["interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db","read.context-purchases-e33271286f0c","wholesale-order#sign"]` · `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post` · `acceptance` `["read.context-purchases-e33271286f0c","wholesale-order#sign"]`
- **验收步骤** 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.final-quotationContractPurchaseOrder` → 观察 `client-obligation-f1c41452bdf2e7e4080a8e5ea2972d869518249b368f40ca6763e789f08531bb`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-f1c41452bdf2e7e4080a8e5ea2972d869518249b368f40ca6763e789f08531bb` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `sign-from-proposal.final-quotationContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"sku":"tea","unit_price_minor":950},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `read.context-purchases-e33271286f0c/wholesale-order%23sign/status`
- **待确认** `id`、`signed_at`、`sku`、`unit_price_minor` 的界面展示要求尚未声明。

<a id="cap-write-sign-9eb1434d-9d8d-5b54-8fb7-931fe-a91904a8fec79bd21bf07e82f343b8a57aa363d4a345b0ad0da776c83b885621--interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db--72cf70739ca6f14e8f9a78f17e70ee207a3c4628726e4bf8a9bd0c6723bd774e"></a>

#### `read.context-wholesale-e33271286f0c` / `wholesale-order#sign`

- **故事步骤** `wholesale-order` · `sign`
- **执行角色** `6963f9e2-5109-5870-830b-d00525570fed`
- **入口操作** `sign-from-proposal.final-quotationContractPurchaseOrder` · `POST /final-quotations/{finalQuotationId}/purchase-orders` · `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post`
- **入口资格** 从 `wholesale-order#sign#discover` 提供的当前关系 `ev:sign-purchase-order` 进入
- **场景前置** `wholesale-order-wholesale#final` · `wholesale-order#sign#discover`
- **资源绑定** `finalQuotationId` 来自 `overdue-refund_capture_8_0`
- **用例请求值** `sku` = `"tea"` · `unit_price_minor` = `950`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-payment` · `ev:request-receipt` · `ev:request-shipment`
- **详情读取** `readContractPurchaseOrder` · `GET /purchase-orders/{contractId}` · `#/paths/~1purchase-orders~1%7BcontractId%7D/get`
- **可读取的响应事实** `$["id"]` = `"story-77-68-6f-6c-65-73-61-6c-65-2d-6f-72-64-65-72-23-73-69-67-6e"` · `service-id` · `$["signed_at"]` = `"2026-04-03T09:00:00Z"` · `service-time` · `$["sku"]` = `"tea"` · `caller` · `$["unit_price_minor"]` = `950` · `caller`
- **HTTP 义务** `read.context-wholesale-e33271286f0c/wholesale-order%23sign/identity` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22id%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22signed_at%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22sku%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/json-equal/%24%5B%22unit_price_minor%22%5D` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/curies` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/ev%3Aproposal` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-payment` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-receipt` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/ev%3Arequest-shipment` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/ev%3Asubject` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/link/self` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/location` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/schema` · `read.context-wholesale-e33271286f0c/wholesale-order%23sign/status`
- **客户端验收场景** `["interaction-c227ea358e8470bdcb1b5525b3dcbbf750ed1d1a8cadc4fe0ba448e6d24611db","read.context-wholesale-e33271286f0c","wholesale-order#sign"]` · `story` `wholesale-order` `#/steps/0` · `implementation` `route.sign-from-caed3679-0cee-53a5-a97b-08410f5abe32.9eb1434d-9d8d-5b54-8fb7-931fe424b16c` `#/paths/~1final-quotations~1%7BfinalQuotationId%7D~1purchase-orders/post` · `acceptance` `["read.context-wholesale-e33271286f0c","wholesale-order#sign"]`
- **验收步骤** 提供 `sku` → 提供 `unit_price_minor` → 执行 `sign-from-proposal.final-quotationContractPurchaseOrder` → 观察 `client-obligation-319b55f87f66b227a5ea6b6aa616ad81fa069ece3c0051a02ae6edd98107dbc7`
- **停止条件** `9eb1434d-9d8d-5b54-8fb7-931fe424b16c`
- **客户端义务** `client-obligation-319b55f87f66b227a5ea6b6aa616ad81fa069ece3c0051a02ae6edd98107dbc7` · `6963f9e2-5109-5870-830b-d00525570fed` · `after-action` · `request` · `sign-from-proposal.final-quotationContractPurchaseOrder` · `real-client` · 预期 `{"fields":{"sku":"tea","unit_price_minor":950},"forbidden":["id","signed_at"]}` · 来源 HTTP 义务 `read.context-wholesale-e33271286f0c/wholesale-order%23sign/status`
- **待确认** `id`、`signed_at`、`sku`、`unit_price_minor` 的界面展示要求尚未声明。

## 待确认与未编译

- `unsupported` Service discovery has no separate domain implementation.（`api.root`、`getApiRoot`）
- `missing-observation` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`、`["interaction-87f16a3986ceccc5db083058c1466e8fd07fdc2185ee21cfb22476ad96ffdeb6","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-7"]`）
- `missing-observation` No authored client observation for listRfpInquiry.（`cap-read-route-list-129be43c-84c6-58d5-8472--811ea73aa2dfa074d4d45ed10ae1fbb488f53c4d6ede436f3c1846d73def1343`、`interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`、`["interaction-9252aaba0df63a7eee84c4216c0667f5c9584dfec6f1c40c93da84c3b42b57da","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-8"]`）
- `missing-observation` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`、`["interaction-b82b63306aa87c46b6f67fbdbf48fc9b3e027e38715e78bf0b376a6691def71e","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-5"]`）
- `missing-observation` No authored client observation for listRfpCounterInquiry.（`cap-read-route-list-3b63de4b-407e-58f0-9fa3--2bcfdc20d0ea24e9f1a164109ce14ce57e7449e0a799546a7d3c5bbf1810009f`、`interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`、`["interaction-bd67a9c3b5ba0456e68b931acf7649e59d73eb46755c98a5412d9eb56e0969fd","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-6"]`）
- `missing-observation` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`、`["interaction-00463a72d88c6f2632b9d606d33de51fe960c32b8e55b6c71c6f34477e74688e","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-2"]`）
- `missing-observation` No authored client observation for listProposalCart.（`cap-read-route-list-854e7e15-5c7a-541d-843d--15f38631608746992c45653d80eb932b75673deb9e7d65cfe9664062a719dc18`、`interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`、`["interaction-a33178ca15f304ec263a92c3e7762abebc19688902740f2ee3c877f541691ba7","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-1"]`）
- `missing-observation` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`、`["interaction-581ca6aaf3fb23f407648710cc286dcc679a40a2a97934d252be12ddf81da222","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-4"]`）
- `missing-observation` No authored client observation for listProposalInitialQuotation.（`cap-read-route-list-bc73858b-3167-5fbc-ac3b--fdc5da9d9324a96ba4a8c6069c0817bd2a6cc5e4a92b453a1abfd335e9a3cd7b`、`interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`、`["interaction-d0f326e8d22dcc31d629388e67970185d91198fbfbb8555e99230064c3764a13","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-3"]`）
- `missing-observation` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`、`["interaction-822b00fdc1efe4cfea5f7341cbff00514cd64f5dfd1adaaab6bb060999737e6f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-1"]`）
- `missing-observation` No authored client observation for listProposalFinalQuotation.（`cap-read-route-list-caed3679-0cee-53a5-a97b--85ba0341ae3dddbc16dd960893f32545e69d00a92a69a4467145c9a475ef6655`、`interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`、`["interaction-c291ccef747e321568a016ffb7976a6edc811b86905c7461326610b97b28a02b","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-2"]`）
- `missing-observation` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`、`["interaction-197f34224486d9ae6803e91215b5330de8b344f3887987b77160223dd6b6d431","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-15"]`）
- `missing-observation` No authored client observation for readRfpInquiry.（`cap-read-route-read-129be43c-84c6-58d5-8472--af6ce5c32627490aa31db1f1a3b4d9195b653deaa6061d2e0f2616cd789e3f9d`、`interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`、`["interaction-a7ed223f6f8a63679622c84ef8b1af3d8893d4613c3c68483acf69c3b925adba","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-16"]`）
- `missing-observation` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`、`["interaction-a93eac27ecd3097636b08325bf6e69181f9641d50cc5135ccc931e988c897c13","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-16"]`）
- `missing-observation` No authored client observation for readConfirmationReceipt.（`cap-read-route-read-3768b04f-29a2-5e02-bd05--f058cf69c64274db7f91aa5e4f4ed63651da27490588f7d0438975370a707c92`、`interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`、`["interaction-ca5ad82ae91844acc57aba2643bc27725ab5cc991d65a56b05a30b417ce56745","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-15"]`）
- `missing-observation` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`、`["interaction-7831eaee77ddcf4145bc12d4c3e8705b1aab92162c06b87d666e6fddc8ed4973","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-14"]`）
- `missing-observation` No authored client observation for readRfpCounterInquiry.（`cap-read-route-read-3b63de4b-407e-58f0-9fa3--9f90d4173f51ecc899e7d8699a8bb5ae388d693e5066e49990f041ec09baa02b`、`interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`、`["interaction-b57e0aa4bb0dde23d4188b5e24e2b413bfb41d537aae6679b97944c207f5ba4c","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-13"]`）
- `missing-observation` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`、`["interaction-074f3d572174d2b3dc8e749cd3c8380253f3f7f5b0a16d5e3574b8d5af296f89","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-23"]`）
- `missing-observation` No authored client observation for readRequestReceipt.（`cap-read-route-read-6a2fe91f-5d04-55bb-9639--06ae0453f3848a8fef21abfb4e3562036cf1ed94e60f651ff1bba5e4ee9c1cb4`、`interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`、`["interaction-1eccf7879bb16752a8342e85d17de6d84841055848619543e52dbe14f4360f75","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-24"]`）
- `missing-observation` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`、`["interaction-72323dc44ba064cfb669715b16e0e6d5beeee92b343d5b8eb19c153c9ef67ab9","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-4"]`）
- `missing-observation` No authored client observation for readProposalCart.（`cap-read-route-read-854e7e15-5c7a-541d-843d--f54ec04abd30e88b2b79a69cf9863fc75f7c0ab7b7fc0b4ed394037511b2523d`、`interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77`、`["read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`、`["interaction-e25ee7eac7cf222b1de2ff0f61f21d75aa990e8b194dba89b74a675f0fb62d77","read.context-online-6bcd83a298c8","read.context-online-6bcd83a298c8#get-3"]`）
- `missing-observation` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`、`["interaction-25d0b346efde70cc2fd5f2a90f939aaad511c3abcc65a13bc64a4db8908dc89a","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-7"]`）
- `missing-observation` No authored client observation for readRequestRefund.（`cap-read-route-read-9842b2e5-eaba-5f34-b864--16e9ce695d51fd234f048492314c4ed26f3794c5cc2db9d1bb6b37d2d4332dbc`、`interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`、`["interaction-72372e6edda8e85bc803f48e90266c8c0c5bf50880047a3b79137130d850fd89","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-8"]`）
- `missing-observation` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`、`["interaction-0b2b29ea2bd3ea9e5cdd4d9f63428bbfd11c5afb0fb99cb8895fcb8829863881","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-19"]`）
- `missing-observation` No authored client observation for readContractPurchaseOrder.（`cap-read-route-read-9eb1434d-9d8d-5b54-8fb7--5633191cabc90ad018635bf6515cfc6c736392063e7eccb195e6fac44ff5a292`、`interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`、`["interaction-804c858118309ba90ecd3dc92d8141a2918630ea56dcb546e17c18b54755063a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-20"]`）
- `missing-observation` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`、`["interaction-2b2fad6041291d77bf318fee5df0ad53c97d108c624a7e2949af3d4479ddae1e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-13"]`）
- `missing-observation` No authored client observation for readConfirmationPayment.（`cap-read-route-read-a7a51170-5d3e-5b01-b3e1--7f5b61b35a5131788cd43f19ca5a3c6fc413cf3e1a8c69839dcceb1a551a22b1`、`interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`、`["interaction-9636441f27781b53fbd6f17c02fc8debae1437345624e823ee6f817d55c0834e","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-14"]`）
- `missing-observation` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`、`["interaction-4552d80e34b20c470333fa2594ebc4420ef87c000cc3d78b7a784a206c396cbb","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-12"]`）
- `missing-observation` No authored client observation for readProposalInitialQuotation.（`cap-read-route-read-bc73858b-3167-5fbc-ac3b--0288cbcaf6bab530440f62c67dd8638fd5de35bba623e4ec43297f4404b99cd2`、`interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`、`["interaction-a06c3411bcd431a1e9a28da1f4fcb031f6455e51b6e1cb0b055cdfb80dd80695","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-11"]`）
- `missing-observation` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`、`["interaction-4bc709268370e92ac79088114084db2901502b4d7c896c888875e84352c48842","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-22"]`）
- `missing-observation` No authored client observation for readRequestPayment.（`cap-read-route-read-c9ffb4af-49c8-5844-9ab2--914c6070c7da6bad5cc4458abc6147acb26eb622ce19e478d1603fe3c1bf86ec`、`interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`、`["interaction-75cf0dcf95eea7ce15bc4b53b053337ba76932cadedaa627d775176b589d1f59","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-21"]`）
- `missing-observation` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`、`["interaction-0c34563cad3aff70f0f7d0065d6e65071235654835669d49f01413886ff46279","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-9"]`）
- `missing-observation` No authored client observation for readProposalFinalQuotation.（`cap-read-route-read-caed3679-0cee-53a5-a97b--37e4ce0b83e5d730b352c984c41a83076da37abdd104b2f025be3612d27072b8`、`interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f`、`["read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`、`["interaction-ce5c01ea0fd30e6170828d76b93a449a652b686a0bb3ec330c8eacdd1a4dfe8f","read.context-wholesale-699913e541b4","read.context-wholesale-699913e541b4#get-10"]`）
- `missing-observation` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`、`["interaction-29f683cab41e31a35c5458bea3ac41c2407e9d631d8ac7fd920d3de9c777b173","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-18"]`）
- `missing-observation` No authored client observation for readConfirmationShipment.（`cap-read-route-read-d39986b0-95c6-5834-807c--31dbde948f6c9a43f4a3f1832d7a4bcb64e60947489ab1216623961f2a250b83`、`interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`、`["interaction-a56dd6ea17c111a83134fb455e93e254190bcdf689247012dd91b1f8841cbcc0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-17"]`）
- `missing-observation` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`、`["interaction-74e90a91723f94a11ea6600f55da6d81db0222dacb7082c7f232488c6f90a9d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-6"]`）
- `missing-observation` No authored client observation for readConfirmationRefund.（`cap-read-route-read-e0a1545d-6ffb-5c5a-bfc3--77b46dac48d84b6667341c8bd1aa0cbfaf4f7e991558dc732974862abe5687cc`、`interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`、`["interaction-e373f2b7726729f59eb237a346a5710c6009a13190e250065b7e1926836fe6d6","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-5"]`）
- `missing-observation` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`、`["interaction-003ec871779a2ae563ca14863e48bdd88ae12fa3b3c40048123174a71cd70ce3","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-25"]`）
- `missing-observation` No authored client observation for readRequestShipment.（`cap-read-route-read-e8b2ae2b-b0e5-5efa-8267--7ab4660bb904ec154efe3171278519fd50a446a902f6b891bb3feb75ac6e8ee7`、`interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`、`["interaction-5555fb021ef42a9c40f5792e6f0c8bfb56cc62619e9d5c8b0a2f341337fcacb0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-26"]`）
- `missing-observation` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`、`["interaction-03f408c2a24576d11fad9f65713d426840513fe4cfaef734cacb823a69d99ca2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-10"]`）
- `missing-observation` No authored client observation for read-from-request.receiptConfirmationReceipt.（`cap-read-route-read-from-6a2fe91f-5d04-55bb--d67bb65bc81c4cc547edbe0e2484d11c5b42b434cb818b170b68f502c79701dd`、`interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`、`["interaction-d9b97947c2ef29522ce04481eacd86702d040eea42086ac75103d694db08989a","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-9"]`）
- `missing-observation` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`、`["interaction-5ebffed5d59602327cb21dfcc0b948a80b9a7ee8fb30a8039e56ae42e669b436","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-1"]`）
- `missing-observation` No authored client observation for read-from-proposal.cartContractPurchaseOrder.（`cap-read-route-read-from-854e7e15-5c7a-541d--5ca792146eb34db7a343224051015c748ce5b9a63fe92a51ec331810b5184974`、`interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d`、`["read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`、`["interaction-ad3c840ee8b678a22a3212304c8ddfa4f7eb13c6897dc66844106f06ec04749d","read.context-online-e021cafa7277","read.context-online-e021cafa7277#get-2"]`）
- `missing-observation` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`、`["interaction-a5c58bb499cfd4fc07ed3890569105766256548bcbe8c0ae4cb6c12b4d0a4e22","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-2"]`）
- `missing-observation` No authored client observation for read-from-request.refundConfirmationRefund.（`cap-read-route-read-from-9842b2e5-eaba-5f34--699d905aa86caa6e02ee5b373f6f81fc9d50c78714dd0eef4925358c2e47c23a`、`interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`、`["interaction-f7fa9ac0d13309fe1f2eea50b7046f6ec19ebbd74d7560ba10312f6dde59b1f2","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-1"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`、`["interaction-727d6c44bd74e53ba781e45c515ba65b1c9641c6ca95885796a28bf8a1e8698c","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-3"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestReceipt.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--7ddefd1046a611a51eaf9e51941ca663440518b86f7503cbfd06e9c46d9346c8`、`interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`、`["interaction-f3b3590378c45e9fee8ddded5e6086117ba89afbef81e46e84ea4a302248b7e2","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-4"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`、`["interaction-1be8db2decb4102ab16ea9530a1ecf26b4f0308a3b4fb005f5661f5d93243ae0","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-5"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestShipment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--a0f04587fda2619b18d04e4504307d4c86a569e71a10ac44a3bf42b83c3d04a6`、`interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`、`["interaction-351794ac7df43445d7005db56cc91ffbf4312f4bc786fc5d6a193a93e9f25183","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-6"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`、`["interaction-52c3549e5891819a0e9942fc8c363f0094bb763330bc7d4540a69264a45da458","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-2"]`）
- `missing-observation` No authored client observation for read-from-contract.purchase-orderRequestPayment.（`cap-read-route-read-from-9eb1434d-9d8d-5b54--c8898dda19fc14d1357f0511e462a65fac5bc0736f0e05da19c144ba15927c35`、`interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`、`["interaction-febd4f6bbccda198961a06ddad2e633e11fdabcf36206b317b00c2097f2ae889","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-1"]`）
- `missing-observation` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`、`["interaction-13e8d9538d70ef002762b0d9163c169ada829a621521784804fdccd5699449f1","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-7"]`）
- `missing-observation` No authored client observation for read-from-request.paymentConfirmationPayment.（`cap-read-route-read-from-c9ffb4af-49c8-5844--407c545aad72793290e5a77b9a6042aeee91dc26ecc0dfe1f59c546b9c33709a`、`interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`、`["interaction-b777145e374897e020443f6120f6e2d068e81d15433f8dcb25e2f2470702406d","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-8"]`）
- `missing-observation` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`、`["interaction-58bf545be8683a098f766bb3aa9436efb139e2d01e5f8f4fa8b11704378dec24","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-2"]`）
- `missing-observation` No authored client observation for read-from-proposal.final-quotationContractPurchaseOrder.（`cap-read-route-read-from-caed3679-0cee-53a5--94df197c7bdfdad0245f8b1d9a41d0aa2f92589ec009df8e7b5adca2c7a0da61`、`interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2`、`["read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`、`["interaction-e895d7b55280cd58316b56b78d5f3a68df595e290f1973fe01f4faf4bd2ad1d2","read.context-wholesale-e33271286f0c","read.context-wholesale-e33271286f0c#get-1"]`）
- `missing-observation` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`、`["interaction-07f029a7659162d973c2ca90ddb200f90376cd5a336cf5a1945b48b97f496cb4","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-3"]`）
- `missing-observation` No authored client observation for read-from-request.shipment-relation.request.refund-request.shipmentRequestRefund.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--374343c7f4898205590f9c433ef88301c4a28210b7bb0ab609437c29569459dc`、`interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50`、`["read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`、`["interaction-227ba5841a4358ee67c6463bba0a6ff290188c0db4f109772d4f9926bc6c8d50","read.context-purchases-e33271286f0c","read.context-purchases-e33271286f0c#get-4"]`）
- `missing-observation` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`、`["interaction-85ff0029f132fdd6d5c94ea9c75c5554d1cec938129ccc4a9f9c84134e72df51","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-11"]`）
- `missing-observation` No authored client observation for read-from-request.shipmentConfirmationShipment.（`cap-read-route-read-from-e8b2ae2b-b0e5-5efa--e93c3a90c76e5c835f0be478fb909b364c6c5f26b7132591d9d4c1e546512119`、`interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57`、`["read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`、`["interaction-d877c7317cf4258cc591abcd73d3a64d8818b0904ed4f0c509f294ab1f29fe57","read.context-purchases-e021cafa7277","read.context-purchases-e021cafa7277#get-12"]`）
