# 多渠道零售：购物车与企业采购

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch multi-channel-retail
pnpm nx build cli
```

两个前期渠道共享一个采购订单合同，随后走付款、发货和签收；发货逾期时可请求退款。

- **线上组合下单**：`POST /carts` 通过 `sku_ids` 选取一个或多个目录商品。组合定价能力计算成交额，两件及以上九折。签约时提交选购商品清单和组合成交额。
- **企业采购**：首轮询价 → 首轮报价 → 还价 → 终版报价。买方沿 HAL 操作进入 `/initial-quotations/{initialQuotationId}/counter-inquiries` 提交还价，最后接受终版报价。签约时提交商品和终版报价中的成交单价。
- **退款分支**：`overdue-refund` 从企业采购故事的发货请求分叉。逾期后申请退款并记录退款确认。

商品目录和参与方属于领域上下文，仅投影内部 GET。模型还保留独立直签入口；该入口的条款由调用方提供。

参考服务的 `GET /` 通过 `ev:skus` 指向商品目录。用 `GET /skus?limit=1` 读取第一页，在 `_embedded["ev:skus"]` 中查看商品，再沿 `next` 和 `prev` 前后翻页。向目录发送 `PATCH` 会收到 HTTP 405，`Allow` 列出支持的方法。

从仓库根目录运行：

```sh
pnpm evidence check --workspace examples/multi-channel-retail --scope 10fbc096-7fb0-5f67-8234-98460e7b119a
pnpm evidence story --workspace examples/multi-channel-retail --flow wholesale-order
pnpm evidence export --workspace examples/multi-channel-retail --verify
pnpm example:multi-channel-retail:accept
```

`accept` 在随机本地端口启动零依赖 Node.js 参考服务，对生成的正向故事和派生负向用例执行黑盒验收。也可运行 `pnpm example:multi-channel-retail:server` 单独启动；参考服务的角色头只是本地测试用的身份代理，不用于生产鉴权。

[故事报告](.evidence/stories/story.md) · [OpenAPI](.evidence/delivery/release/openapi.json) · [HTTP 验收计划](.evidence/acceptance/evidence-acceptance.json)
