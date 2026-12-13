# RDBMS and SQL Lab: Building KedaiKu —— 逐句翻译与任务指引

> 说明：本文按原文档顺序逐句翻译，并在每一句/每个任务后给出“要做什么”。SQL 语句保留原文；原文中的空白答题表格用“（原文为空白作答表格）”标明，你需要按提示把答案填写进去。文中给出的“参考写法/提示”用于帮助你理解题意，正式提交时请按老师要求独立完成并填写。

---

## 0. 文档基本信息

| 原文 Item / Details | 翻译 |
|---|---|
| MCST1033 BIG DATA MANAGEMENT \| WEEK 5 \| TOPIC 5.0 | MCST1033 大数据管理 \| 第 5 周 \| 主题 5.0 |
| RDBMS and SQL Lab: Building KedaiKu | 关系数据库与 SQL 实验：构建 KedaiKu |
| Student instructions and answer sheet | 学生操作说明与答题纸 |

| 项目 | 原文 | 翻译 |
|---|---|---|
| Duration | About 3 hours (can be split over two sessions: Parts 1 to 5, then Parts 6 to 9) | 时长：约 3 小时（可拆成两次课完成：第 1–5 部分，然后第 6–9 部分） |
| Mode | Pairs (one keyboard, swap the driver at every new Part) | 形式：两人一组（共用一台电脑，每进入一个新部分就交换操作者） |
| Tools | MySQL Server 8 and MySQL Workbench (see the installation slide in the RDBMS deck) | 工具：MySQL Server 8 和 MySQL Workbench（见 RDBMS 课件中的安装幻灯片） |
| Files | kedaiku_data.sql (sample data, from the course folder or e-learning) | 文件：kedaiku_data.sql（示例数据，从课程文件夹或 e-learning 获取） |
| Linked slides | 03-01 RDBMS (relational model, keys, integrity, views, DDL, DML) and 03-02 Data Modelling | 关联课件：03-01 RDBMS（关系模型、键、完整性、视图、DDL、DML）和 03-02 数据建模 |

**你要做什么：** 先确认电脑已装好 MySQL Server 8 和 Workbench，拿到 `kedaiku_data.sql`，并和搭档约定每部分轮换操作。

---

## 1. Learning outcomes（学习目标）

原文：By the end of this lab you should be able to:
翻译：完成本实验后，你应当能够：

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| identify superkeys, candidate keys, primary, alternate, composite and foreign keys in real tables; | 在真实的表中识别超键、候选键、主键、备用键、复合键和外键； | 在 Part 1 用纸笔完成键的识别。 |
| create a small relational database with DDL, including PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK and DEFAULT constraints; | 使用 DDL 创建一个小型关系数据库，包括 PRIMARY KEY、FOREIGN KEY、UNIQUE、NOT NULL、CHECK 和 DEFAULT 约束； | 在 Part 2 编写并运行 CREATE TABLE。 |
| change a table structure with ALTER TABLE and explain what each change does; | 使用 ALTER TABLE 修改表结构，并解释每次修改的作用； | 在 Part 3 逐条执行 ALTER 并 DESCRIBE 观察变化。 |
| predict which statements break an integrity constraint, then confirm it in MySQL; | 先预测哪些语句会破坏完整性约束，然后在 MySQL 中验证； | 在 Part 5 先写预测，再运行。 |
| insert, update and delete data safely with DML, including INSERT ... SELECT and an UPDATE with a subquery; | 使用 DML 安全地插入、更新和删除数据，包括 `INSERT ... SELECT` 和带子查询的 `UPDATE`； | 在 Part 4、6 完成数据操作。 |
| answer business questions with SELECT, WHERE, BETWEEN, IN, LIKE, IS NULL, ORDER BY, LIMIT, GROUP BY and HAVING; | 使用 SELECT、WHERE、BETWEEN、IN、LIKE、IS NULL、ORDER BY、LIMIT、GROUP BY 和 HAVING 回答业务问题； | 在 Part 7 每题写一条 SELECT。 |
| create views and explain when a view can and cannot be updated. | 创建视图，并解释视图什么时候可以更新、什么时候不能更新。 | 在 Part 8 做视图并尝试更新。 |

---

## 2. The scenario（情景）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| KedaiKu is a small Malaysian online marketplace. | KedaiKu 是马来西亚一家小型在线集市/电商平台。 | 了解案例背景。 |
| Today it keeps its customers, products and orders in spreadsheets. | 目前它把客户、商品和订单保存在电子表格里。 | 理解“为什么要改成数据库”。 |
| The owner wants a proper relational database. | 店主想要一个规范的关系数据库。 | 明确目标：把电子表格变成关系表。 |
| Your pair is the data team: you will design the tables, load the data, protect it with constraints and answer the questions the owner keeps asking. | 你们这组两人就是数据团队：你们将设计表、加载数据、用约束保护数据，并回答店主反复提出的问题。 | 分工：一人操作时另一人记录答案。 |
| KedaiKu is also the running case in Weeks 9 to 11, where the same data moves into MongoDB. | KedaiKu 也是第 9 到第 11 周的贯穿案例，同样的数据会迁移到 MongoDB。 | 知道这个案例后面还会用。 |
| Keep your SQL script: you will compare the two designs later. | 保留你的 SQL 脚本：以后你会比较两种设计。 | 务必保存好 `kedaiku_<学号>.sql`。 |
| The database has four tables: | 数据库有四张表： | 记住下面四张表的含义。 |

| Table（表） | Holds（保存什么） | One row is（一行表示） |
|---|---|---|
| customers | 从 KedaiKu 购买商品的人 | 一位客户 |
| products | 待售商品 | 一个商品（SKU） |
| orders | 订单头信息 | 某位客户下的一笔订单 |
| order_items | 每笔订单中的明细行 | 某笔订单中的一个商品 |

---

## 3. Plan for the session（课时安排）

| Part | Activity | Slides it practises | Time |
|---|---|---|---|
| 1 | Keys detective (paper) / 键侦探（纸笔） | Relations, relational keys / 关系、关系键 | 15 min |
| 2 | Build the KedaiKu schema (DDL) / 构建 KedaiKu 模式（DDL） | CREATE TABLE, constraints / 建表与约束 | 30 min |
| 3 | Change the structure (ALTER TABLE) / 修改结构（ALTER TABLE） | ALTER, DESCRIBE | 10 min |
| 4 | Load the sample data / 加载示例数据 | INSERT INTO | 5 min |
| 5 | Constraint breaker: predict, run, explain / 约束破坏者：预测、运行、解释 | Integrity constraints / 完整性约束 | 20 min |
| 6 | Keep the data up to date (DML) / 保持数据最新（DML） | INSERT ... SELECT, UPDATE, DELETE, CREATE TABLE ... AS | 25 min |
| 7 | Query challenge (points) / 查询挑战（计分） | SELECT ... WHERE, BETWEEN, IN, LIKE, GROUP BY | 35 min |
| 8 | Views / 视图 | Base relations and views / 基表与视图 | 15 min |
| 9 | Exit ticket / 出门票（随堂小测） | All / 全部 | 10 min |

**你要做什么：** 按时间盒推进，Part 1 先不要碰电脑，Part 5 先预测再运行，Part 9 个人完成。

---

## 4. Before you start（开始之前）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Open MySQL Workbench and connect to your local MySQL server. | 打开 MySQL Workbench 并连接到本地 MySQL 服务器。 | 确认连接成功。 |
| Create a new SQL tab and save it as `kedaiku_<matricNo>.sql`. | 新建一个 SQL 标签页，并保存为 `kedaiku_<学号>.sql`。 | 把 `<matricNo>` 换成你的学号。 |
| Type every statement in this file, with a comment above it, for example `-- Task 2.3`. | 把每一条语句都输入到这个文件里，并在上面写注释，例如 `-- Task 2.3`。 | 每条 SQL 前加任务号注释，提交时要检查。 |
| Run one statement at a time with Ctrl+Enter, or a selection with Ctrl+Shift+Enter, so you can read each result. | 用 Ctrl+Enter 一次运行一条语句，或用 Ctrl+Shift+Enter 运行选中的语句，这样你能看清每一个结果。 | 不要一次全跑，逐条看结果。 |
| Workbench runs in safe update mode by default: UPDATE and DELETE must use a key column in WHERE. Every task in this lab does, so leave safe mode on. | Workbench 默认开启安全更新模式：UPDATE 和 DELETE 的 WHERE 中必须使用键列。本实验每个任务都满足这一点，所以保持安全模式开启。 | 不要关闭 safe update mode；写 UPDATE/DELETE 时确保 WHERE 用主键/键列。 |

---

## 5. Part 1: Keys detective (15 min, paper)（第 1 部分：键侦探，15 分钟，纸笔）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Work on paper before you touch the computer. | 在碰电脑之前先在纸上完成。 | 本部分不要开 MySQL，直接写答案。 |
| The extracts below come from the KedaiKu tables. | 下面的摘录来自 KedaiKu 的表。 | 仔细看两张摘录表。 |

### Extract A: customers（5 of 20 rows, 5 of 7 columns / 20 行中的 5 行，7 列中的 5 列）

| cust_id（客户ID） | full_name（姓名） | email（邮箱） | state（州） | tier（等级） |
|---|---|---|---|---|
| 1 | Aisyah Rahman | aisyah.r@mail.my | Johor | Gold |
| 2 | Chong Wei Ming | chongwm@mail.my | Johor | Silver |
| 11 | Hafiz Azman | hafiz.a@mail.my | Johor | Bronze |
| 15 | Wong Siew Lan | siewlan.w@mail.my | Johor | Bronze |
| 19 | Ng Pei Shan | peishan.n@mail.my | Selangor | Gold |

### Extract B: order_items（6 of 59 rows / 59 行中的 6 行）

| order_no（订单号） | sku（商品编码） | qty（数量） | unit_price（单价） |
|---|---|---|---|
| 2504 | P001 | 3 | 189.00 |
| 2504 | P012 | 4 | 279.00 |
| 2510 | P009 | 1 | 23.00 |
| 2510 | P014 | 2 | 89.00 |
| 2512 | P009 | 2 | 23.00 |
| 2524 | P005 | 3 | 45.00 |

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Business rules: every customer has a unique email address; a product appears at most once in the same order (more units means a bigger qty). | 业务规则：每位客户都有唯一的邮箱地址；同一商品在同一订单中最多出现一次（数量更多就增大 qty）。 | 这两条规则是判断键和约束的依据。 |

### Task 1.1
- **原文：** The full customers table has 7 attributes and 20 tuples. What are its degree and cardinality? What are the degree and cardinality of Extract A?
- **翻译：** 完整的 customers 表有 7 个属性、20 个元组。它的度（degree）和基数（cardinality）分别是多少？Extract A 的度和基数分别是多少？
- **要做什么：** 度 = 列数，基数 = 行数。完整表：degree = 7，cardinality = 20；Extract A：degree = 5，cardinality = 5。填入原文空白表格。

### Task 1.2
- **原文：** List four superkeys of customers.
- **翻译：** 列出 customers 的四个超键。
- **要做什么：** 超键 = 能唯一标识一行的属性（集）。任何包含候选键的集合都是超键。可写：`{cust_id}`、`{email}`、`{cust_id, full_name}`、`{email, state}` 等（只要包含 `cust_id` 或 `email` 且能唯一即可）。填入空白表格。

### Task 1.3
- **原文：** Is {state, tier} a superkey? Use the rows in Extract A to prove your answer.
- **翻译：** `{state, tier}` 是超键吗？用 Extract A 中的行证明你的答案。
- **要做什么：** 检查是否有两行的 `(state, tier)` 相同。Johor + Bronze 出现两次（cust_id 11 和 15），所以**不是**超键。把这例子写进答案。

### Task 1.4
- **原文：** Which superkeys are candidate keys? Explain using the irreducibility property.
- **翻译：** 哪些超键是候选键？用不可约性（最小性）解释。
- **要做什么：** 候选键 = 去掉任何一个属性后就不再是超键的最小超键。`{cust_id}` 和 `{email}` 是候选键；`{cust_id, full_name}` 等更大集合可以再缩小，不是候选键。

### Task 1.5
- **原文：** Choose the primary key and name the alternate key. Give one reason for your choice.
- **翻译：** 选择主键并指出备用键，给出一个选择理由。
- **要做什么：** 例如选 `cust_id` 为主键（短、稳定、可 AUTO_INCREMENT），`email` 为备用键；也可以反过来，但要说明理由（如邮箱天然唯一但可能变化）。

### Task 1.6
- **原文：** In Extract B, why is neither {order_no} nor {sku} a key on its own? What is the key of order_items, and what kind of key is it?
- **翻译：** 在 Extract B 中，为什么 `{order_no}` 和 `{sku}` 单独都不是键？`order_items` 的键是什么？它属于哪种键？
- **要做什么：** `order_no = 2504` 对应 P001 和 P012；`sku = P009` 对应 2510 和 2512，所以都不唯一。键是 `{order_no, sku}`，属于**复合键 / 复合主键（composite key）**。

### Task 1.7
- **原文：** Which attributes of order_items are foreign keys, and which relation does each reference?
- **翻译：** `order_items` 中哪些属性是外键？各自引用哪个关系？
- **要做什么：** `order_no` → 引用 `orders(order_no)`；`sku` → 引用 `products(sku)`。

### Task 1.8
- **原文：** Write the relation schema of all four tables in the notation from the slides, for example Customer (cust_id, full_name, ...). Underline the PK and mark each FK.
- **翻译：** 用幻灯片中的记号写出四张表的关系模式，例如 `Customer (cust_id, full_name, ...)`。用下划线标出主键，并标注每个外键。
- **要做什么：** 参考写法（下划线表示 PK）：
  - `customers(<u>cust_id</u>, full_name, email, city, state, tier, joined_date)`
  - `products(<u>sku</u>, name, category, price, stock)`
  - `orders(<u>order_no</u>, cust_id [FK→customers], order_date, status)`
  - `order_items(<u>order_no</u> [FK→orders], <u>sku</u> [FK→products], qty, unit_price)`

---

## 6. Part 2: Build the KedaiKu schema (30 min)（第 2 部分：构建模式，30 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Write the DDL yourself from the specification. | 根据下面的规格自己编写 DDL。 | 不要复制别人的，按规格写 CREATE TABLE。 |
| Use exactly these table and column names: the data file in Part 4 depends on them. | 表名和列名必须完全一致：第 4 部分的数据文件依赖这些名字。 | 拼写、大小写都要照抄。 |

### customers 表规格

| Column（列） | Data type（数据类型） | Constraint / rule（约束/规则） |
|---|---|---|
| cust_id | INT | 主键，AUTO_INCREMENT |
| full_name | VARCHAR(50) | 必填（NOT NULL） |
| email | VARCHAR(80) | 必填，两个客户不能共用邮箱（UNIQUE） |
| city | VARCHAR(30) | 可选（可以为 NULL） |
| state | VARCHAR(30) | 必填 |
| tier | VARCHAR(10) | 必填，默认 `'Bronze'`，只能是 `'Bronze'`、`'Silver'` 或 `'Gold'` |
| joined_date | DATE | 必填 |

### products 表规格

| Column | Data type | Constraint / rule |
|---|---|---|
| sku | CHAR(4) | 主键，例如 `'P001'` |
| name | VARCHAR(60) | 必填 |
| category | VARCHAR(20) | 必填 |
| price | DECIMAL(8,2) | 必填，必须大于 0 |
| stock | INT | 必填，默认 0，不能为负数 |

### orders 表规格

| Column | Data type | Constraint / rule |
|---|---|---|
| order_no | INT | 主键 |
| cust_id | INT | 必填，指向 customers 的外键 |
| order_date | DATE | 必填 |
| status | VARCHAR(12) | 必填，默认 `'Processing'`，只能是 `'Processing'`、`'Shipped'`、`'Delivered'`、`'Cancelled'` |

### order_items 表规格

| Column | Data type | Constraint / rule |
|---|---|---|
| order_no | INT | 必填，指向 orders 的外键 |
| sku | CHAR(4) | 必填，指向 products 的外键 |
| qty | INT | 必填，必须大于 0 |
| unit_price | DECIMAL(8,2) | 必填（下单时的价格） |
| (table level)（表级） |  | 主键是 `(order_no, sku)` |

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Naming rule: Give every table-level constraint a name, e.g. `pk_order_items`, `fk_order_cust`, `chk_price`. Named constraints make error messages easier to read and are easier to drop later. | 命名规则：给每个表级约束起名字，例如 `pk_order_items`、`fk_order_cust`、`chk_price`。命名约束让错误信息更易读，以后也更容易删除。 | 表级 PK/FK/CHECK/UNIQUE 都用 `CONSTRAINT 名字 ...` 写法。 |

### Task 2.1
- **原文：** Create the database and select it.
- **翻译：** 创建数据库并选中它。
- **原文已给 SQL：** `CREATE DATABASE kedaiku;` / `USE kedaiku;`
- **要做什么：** 逐条运行这两句，确认 Workbench 中当前库是 kedaiku。

### Task 2.2
- **原文：** Before you type: in which order must the four tables be created, and why?
- **翻译：** 在动手输入之前：四张表必须按什么顺序创建？为什么？
- **要做什么：** 先建 `customers` 和 `products`（无依赖），再建 `orders`（依赖 customers），最后建 `order_items`（依赖 orders 和 products）。因为外键要求被引用的表先存在。

### Task 2.3
- **原文：** Write and run the CREATE TABLE statements for customers and products. Use column-level constraints for simple rules and a table-level CHECK for tier.
- **翻译：** 编写并运行 customers 和 products 的 CREATE TABLE 语句。简单规则用列级约束，`tier` 用表级 CHECK。
- **要做什么：** 按上表写；`email UNIQUE`、`full_name NOT NULL`、`price > 0`、`stock >= 0 DEFAULT 0` 可列级；`tier` 写成 `CONSTRAINT chk_tier CHECK (tier IN ('Bronze','Silver','Gold')) DEFAULT 'Bronze'`（DEFAULT 可列级）。

### Task 2.4
- **原文：** Write and run the CREATE TABLE statements for orders and order_items. The composite primary key and both foreign keys of order_items must be table-level constraints.
- **翻译：** 编写并运行 orders 和 order_items 的 CREATE TABLE 语句。`order_items` 的复合主键和两个外键都必须写成表级约束。
- **要做什么：** `order_items` 用 `CONSTRAINT pk_order_items PRIMARY KEY (order_no, sku)`、`CONSTRAINT fk_order_cust FOREIGN KEY (order_no) REFERENCES orders(order_no)`、`CONSTRAINT fk_order_sku FOREIGN KEY (sku) REFERENCES products(sku)`（名字可自拟但要清晰）。

### Task 2.5
- **原文：** Check your work. Run the two statements below and compare with the checkpoint.
- **翻译：** 检查你的工作。运行下面两条语句，并与检查点对照。
- **原文已给 SQL：** `SHOW TABLES;` / `DESCRIBE order_items;`
- **Checkpoint 翻译：** `SHOW TABLES` 应列出 4 张表；在 `DESCRIBE order_items` 中，`order_no` 和 `sku` 的 Key 列都显示 `PRI`，Null 列都显示 `NO`。
- **要做什么：** 不满足就回头改表结构（必要时 DROP 后重建）。

---

## 7. Part 3: Change the structure with ALTER TABLE (10 min)（第 3 部分：用 ALTER TABLE 修改结构，10 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| KedaiKu wants to try storing phone numbers. | KedaiKu 想试着存储电话号码。 | 准备在 customers 上加字段。 |
| Run each change on customers and run DESCRIBE customers after each one to see its effect. | 在 customers 上执行每一项修改，并且每执行完一项就运行 `DESCRIBE customers` 查看效果。 | 每次改完都 DESCRIBE，记录变化。 |

### Task 3.1
- **原文：** Add a column phone of type VARCHAR(15).
- **翻译：** 增加一个 `phone` 列，类型为 `VARCHAR(15)`。
- **参考写法：** `ALTER TABLE customers ADD COLUMN phone VARCHAR(15);`
- **要做什么：** 运行后 `DESCRIBE customers;`。

### Task 3.2
- **原文：** Some numbers include the +60 country code. Change phone to VARCHAR(20).
- **翻译：** 有些号码包含 +60 国家代码。把 `phone` 改成 `VARCHAR(20)`。
- **参考写法：** `ALTER TABLE customers MODIFY COLUMN phone VARCHAR(20);`
- **要做什么：** 运行后 DESCRIBE，看类型变化。

### Task 3.3
- **原文：** Add a named constraint uq_phone so that no two customers share a phone number. Why is this allowed even though every existing phone value is NULL?
- **翻译：** 增加一个命名约束 `uq_phone`，使两个客户不能共用电话号码。为什么即使现有 phone 值全是 NULL，这也被允许？
- **参考写法：** `ALTER TABLE customers ADD CONSTRAINT uq_phone UNIQUE (phone);`
- **要做什么：** 原因：MySQL 的 UNIQUE 允许多个 NULL，因为 NULL 表示“未知”，两个 NULL 不相等，不构成重复。把这句话写进答案。

### Task 3.4
- **原文：** The owner changes her mind. Remove the phone column. What happens to uq_phone?
- **翻译：** 店主改主意了。删除 `phone` 列。`uq_phone` 会怎样？
- **参考写法：** `ALTER TABLE customers DROP COLUMN phone;`
- **要做什么：** 该列被删除时，定义在它上面的 `uq_phone` 约束也一起被删除。记录这个结论。

---

## 8. Part 4: Load the sample data (5 min)（第 4 部分：加载示例数据，5 分钟）

### Task 4.1
- **原文：** Open `kedaiku_data.sql` in Workbench (File, Open SQL Script) and run the whole script with the lightning icon. It contains four `INSERT INTO ... VALUES` statements, one per table.
- **翻译：** 在 Workbench 中打开 `kedaiku_data.sql`（File → Open SQL Script），点击闪电图标运行整个脚本。它包含四条 `INSERT INTO ... VALUES` 语句，每张表一条。
- **要做什么：** 用菜单打开脚本文件，整脚本运行，确认没有报错。

### Task 4.2
- **原文：** Check the row counts.
- **翻译：** 检查各表行数。
- **原文已给 SQL：**
  ```sql
  SELECT COUNT(*) FROM customers;
  SELECT COUNT(*) FROM products;
  SELECT COUNT(*) FROM orders;
  SELECT COUNT(*) FROM order_items;
  ```
- **Checkpoint 翻译：** 20 位客户、15 个商品、30 笔订单、59 条订单明细。
- **要做什么：** 四条 COUNT 结果必须与检查点一致，否则先检查 Part 2 建表和 Part 4 数据文件。

---

## 9. Part 5: Constraint breaker (20 min)（第 5 部分：约束破坏者，20 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| For each statement, first predict on paper whether it succeeds or fails, and which rule decides it. | 对每条语句，先在纸上预测它是成功还是失败，以及由哪条规则决定。 | 先写预测，不要先运行。 |
| Only then run it and write down what MySQL said. | 然后才运行它，并写下 MySQL 的提示信息。 | 把报错原文/关键码记下来。 |
| Your prediction earns the mark, not the run. | 得分依据是预测，而不是运行结果。 | 预测列必须填；运行列只是验证。 |

### 任务表（原文表格已翻译表头，预测列与结果列需你填写）

| Task | Statement（原句保留） | Prediction: pass or fail? Which rule?（预测：通过/失败？哪条规则？） | What MySQL said（MySQL 说了什么） |
|---|---|---|---|
| 5.1 | `INSERT INTO customers (full_name, email, state, joined_date) VALUES ('Lee Chee Keong', 'aisyah.r@mail.my', 'Johor', '2025-06-01');` | （填） | （填） |
| 5.2 | `INSERT INTO products VALUES ('P016', 'Mystery Box', 'Gift', -5.00, 10);` | （填） | （填） |
| 5.3 | `INSERT INTO orders VALUES (2601, 999, '2025-11-01', 'Processing');` | （填） | （填） |
| 5.4 | `INSERT INTO customers (full_name, email, state, joined_date) VALUES (NULL, 'noname@mail.my', 'Johor', '2025-06-01');` | （填） | （填） |
| 5.5 | `INSERT INTO order_items VALUES (2501, 'P011', 1, 139.00);` | （填） | （填） |
| 5.6 | `DELETE FROM customers WHERE cust_id = 1;` | （填） | （填） |
| 5.7 | `UPDATE orders SET status = 'Lost' WHERE order_no = 2502;` | （填） | （填） |
| 5.8 | `INSERT INTO customers (cust_id, full_name, email, state, joined_date) VALUES (NULL, 'Lee Chee Keong', 'lee.ck@mail.my', 'Johor', '2025-06-01');` | （填） | （填） |

**提示（不等于标准答案，需结合你的数据判断）：**
- 5.1：`aisyah.r@mail.my` 已存在 → 违反 `email` 的 UNIQUE。
- 5.2：`price = -5.00` → 违反 `price > 0` 的 CHECK / 域约束。
- 5.3：`cust_id = 999` 在 customers 中不存在 → 违反外键（引用完整性）。
- 5.4：`full_name = NULL` → 违反 NOT NULL（必填数据）。
- 5.5：检查 `order_no = 2501` 是否存在于 orders、`P011` 是否存在于 products，以及 `(2501, 'P011')` 是否已存在（复合主键冲突）；据此判断。
- 5.6：客户 1 已被 orders 引用 → 违反外键（引用完整性）。
- 5.7：`'Lost'` 不在允许的状态列表 → 违反 CHECK（域约束）。
- 5.8：`cust_id = NULL` 触发 AUTO_INCREMENT，邮箱是新的 → 通常**成功**；记下生成的 cust_id。

### Task 5.9
- **原文：** Find the customer you added in 5.8 and note the cust_id it received. Then remove that customer so the data returns to its starting point.
- **翻译：** 找到你在 5.8 添加的客户，记下它获得的 `cust_id`。然后删除该客户，使数据回到初始状态。
- **原文已给 SQL：**
  ```sql
  SELECT * FROM customers WHERE email = 'lee.ck@mail.my';
  DELETE FROM customers WHERE email = 'lee.ck@mail.my';
  ```
- **要做什么：** 先 SELECT 记下 cust_id，再 DELETE；之后行数应恢复为 20。

### Task 5.10
- **原文：** Group the failures from 5.1 to 5.7 under the three integrity rules from the slides: entity integrity, referential integrity and general constraints (including required data and domain checks).
- **翻译：** 把 5.1 到 5.7 中失败的语句按幻灯片中的三类完整性规则归类：实体完整性、引用完整性、一般约束（包括必填数据和域检查）。
- **要做什么：** 在空白表格中分三类填写。提示：5.3、5.6 属于引用完整性；5.2、5.7 属于域检查（一般约束）；5.4 属于必填数据（一般约束）；5.1 属于唯一性（一般约束）；5.5 按你的判断归类。实体完整性指主键非空且唯一，若某语句试图破坏主键则归此类。

---

## 10. Part 6: Keep the data up to date (25 min)（第 6 部分：保持数据最新，25 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Every change in this Part is permanent. | 本部分的每一项修改都是永久性的。 | 改之前先确认。 |
| Get into the habit of running a SELECT with the same WHERE clause first, so you can see which rows you are about to change. | 养成先用相同 WHERE 条件运行 SELECT 的习惯，这样你能看到将要修改哪些行。 | 每次 UPDATE/DELETE 前先 SELECT。 |

### Task 6.1
- **原文：** Add a new product with a column list: SKU P016, 'Kuih Raya Combo Box', category Grocery, price 59.90, stock 50.
- **翻译：** 使用列名清单插入一个新商品：SKU 为 P016，名称 `'Kuih Raya Combo Box'`，类别 Grocery，价格 59.90，库存 50。
- **参考写法：**
  ```sql
  INSERT INTO products (sku, name, category, price, stock)
  VALUES ('P016', 'Kuih Raya Combo Box', 'Grocery', 59.90, 50);
  ```
- **要做什么：** 先 `SELECT * FROM products WHERE sku = 'P016';` 确认不存在，再插入。

### Task 6.2
- **原文：** Add P017 'Cooling Gel Pillow', category Home, price 75.00, stock 18 without a column list. What could go wrong with this style if someone later adds a column to products?
- **翻译：** 不使用列名清单插入 P017 `'Cooling Gel Pillow'`，类别 Home，价格 75.00，库存 18。如果以后有人给 products 增加一列，这种写法可能出什么问题？
- **参考写法：**
  ```sql
  INSERT INTO products VALUES ('P017', 'Cooling Gel Pillow', 'Home', 75.00, 18);
  ```
- **要做什么：** 记录答案：不写列名时，VALUES 的个数和顺序必须与表结构完全一致；若以后加列，会报错或把值插到错误的列中，所以应始终写列名清单。

### Task 6.3
- **原文：** Create a table `restock_list` (`sku CHAR(4) PRIMARY KEY`, `name VARCHAR(60) NOT NULL`, `stock INT NOT NULL`). Then fill it with `INSERT ... SELECT` using every product whose stock is below 20.
- **翻译：** 创建表 `restock_list`（`sku CHAR(4)` 主键，`name VARCHAR(60)` 非空，`stock INT` 非空）。然后用 `INSERT ... SELECT` 把所有库存低于 20 的商品填进去。
- **Checkpoint 翻译：** 5 行。
- **参考写法：**
  ```sql
  CREATE TABLE restock_list (
    sku CHAR(4) PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    stock INT NOT NULL
  );
  INSERT INTO restock_list (sku, name, stock)
  SELECT sku, name, stock FROM products WHERE stock < 20;
  ```
- **要做什么：** 运行 `SELECT COUNT(*) FROM restock_list;` 确认是 5 行。

### Task 6.4
- **原文：** Teh Tarik 3-in-1 (P010) has been restocked. Set its stock to 100.
- **翻译：** Teh Tarik 3-in-1（P010）已补货。把它的库存设为 100。
- **参考写法：**
  ```sql
  UPDATE products SET stock = 100 WHERE sku = 'P010';
  ```
- **要做什么：** 先 SELECT 再 UPDATE，再 SELECT 确认。

### Task 6.5
- **原文：** KedaiKu raises the price of the Batik Tote Bag (P005) to 49.00. Order 2524 is still Processing, so its P005 line must use the new price. Update products first, then update the order line with a subquery that reads the price from products.
- **翻译：** KedaiKu 把 Batik Tote Bag（P005）的价格提高到 49.00。订单 2524 仍处于 Processing，因此其中的 P005 明细行必须使用新价格。先更新 products，再用一个从 products 读取价格的子查询更新该订单明细行。
- **Checkpoint 翻译：** 订单 2524 的 P005 行：`unit_price = 49.00`（原来是 45.00）。
- **参考写法：**
  ```sql
  UPDATE products SET price = 49.00 WHERE sku = 'P005';
  UPDATE order_items
  SET unit_price = (SELECT price FROM products WHERE sku = 'P005')
  WHERE order_no = 2524 AND sku = 'P005';
  ```
- **要做什么：** 按顺序执行两条 UPDATE，最后 SELECT 验证单价。

### Task 6.6
- **原文：** Order 2512 was cancelled and must be removed. First try `DELETE FROM orders WHERE order_no = 2512;` and record the error. Then delete it correctly.
- **翻译：** 订单 2512 已取消，必须删除。先尝试 `DELETE FROM orders WHERE order_no = 2512;` 并记录错误。然后用正确的方式删除。
- **参考写法：**
  ```sql
  -- 先尝试（会失败）
  DELETE FROM orders WHERE order_no = 2512;

  -- 正确做法：先删子表，再删父表
  DELETE FROM order_items WHERE order_no = 2512;
  DELETE FROM orders WHERE order_no = 2512;
  ```
- **要做什么：** 记录第一次的外键报错；按“先子后父”顺序删除。

### Task 6.7
- **原文：** Make a copy of the Gold customers with `CREATE TABLE ... AS`: columns `cust_id`, `full_name` and `email`. Then rename it to `vip_customers` and run `DESCRIBE vip_customers;`. Which constraint from customers did not come across?
- **翻译：** 用 `CREATE TABLE ... AS` 复制 Gold 客户：列包括 `cust_id`、`full_name` 和 `email`。然后把它改名为 `vip_customers` 并运行 `DESCRIBE vip_customers;`。customers 中的哪个约束没有被带过来？
- **Checkpoint 翻译：** 5 行。
- **参考写法：**
  ```sql
  CREATE TABLE gold_copy AS
  SELECT cust_id, full_name, email FROM customers WHERE tier = 'Gold';
  RENAME TABLE gold_copy TO vip_customers;
  DESCRIBE vip_customers;
  ```
- **要做什么：** 答案要点：`CREATE TABLE ... AS SELECT` 只复制列和数据，不复制主键、AUTO_INCREMENT、UNIQUE、外键、CHECK、DEFAULT 等约束（DESCRIBE 中 Key 列为空）。确认 5 行。

| 原文 | 翻译 |
|---|---|
| Checkpoint after Part 6: 17 products, 29 orders, 58 order items. | 第 6 部分结束检查点：17 个商品、29 笔订单、58 条订单明细。 |

**你要做什么：** 用 COUNT 核对这三个数字。

---

## 11. Part 7: Query challenge (35 min)（第 7 部分：查询挑战，35 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Write one SELECT per question. | 每题写一条 SELECT。 | 不要合并多题。 |
| The expected row count lets you check yourself. | 期望行数用于自查。 | 跑完对照 Expected。 |
| Score: Level 1 = 1 point, Level 2 = 2 points, Level 3 = 3 points, Stretch = 5 bonus points. | 计分：L1 = 1 分，L2 = 2 分，L3 = 3 分，Stretch = 5 分加分。 | 按难度选题。 |
| The pair with the most points after 35 minutes presents two of its queries. | 35 分钟后得分最高的组合展示其中两条查询。 | 准备好讲解两条。 |

| 原文 Note | 翻译 |
|---|---|
| The counts assume you finished Parts 5 and 6. If your counts differ, check Part 6 first. | 这些行数是在你完成第 5、6 部分之后的结果。如果行数不同，先检查第 6 部分。 |

### Q1 [L1]
- **原文：** List the name and price of every product, cheapest first.
- **翻译：** 列出每个商品的名称和价格，按价格从低到高。
- **Expected 翻译：** 17 行；第一行是 Teh Tarik 3-in-1，14.90。
- **参考写法：** `SELECT name, price FROM products ORDER BY price ASC;`

### Q2 [L1]
- **原文：** Show cust_id, full_name and city of customers in the state of Johor.
- **翻译：** 显示州为 Johor 的客户的 cust_id、full_name 和 city。
- **Expected：** 4 行。
- **参考写法：** `SELECT cust_id, full_name, city FROM customers WHERE state = 'Johor';`

### Q3 [L1]
- **原文：** List products priced from RM50 to RM150, both ends included. Use BETWEEN.
- **翻译：** 列出价格在 RM50 到 RM150 之间（含两端）的商品。使用 BETWEEN。
- **Expected：** 7 行。
- **参考写法：** `SELECT * FROM products WHERE price BETWEEN 50 AND 150;`

### Q4 [L1]
- **原文：** Show orders whose status is Shipped or Processing. Use IN.
- **翻译：** 显示状态为 Shipped 或 Processing 的订单。使用 IN。
- **Expected：** 8 行。
- **参考写法：** `SELECT * FROM orders WHERE status IN ('Shipped', 'Processing');`

### Q5 [L2]
- **原文：** Customers whose full name starts with the letter A.
- **翻译：** 姓名以字母 A 开头的客户。
- **Expected：** 4 行。
- **参考写法：** `SELECT * FROM customers WHERE full_name LIKE 'A%';`

### Q6 [L2]
- **原文：** Customers whose full name has i as the second letter.
- **翻译：** 姓名第二个字母是 i 的客户。
- **Expected：** 4 行。
- **参考写法：** `SELECT * FROM customers WHERE full_name LIKE '_i%';`

### Q7 [L2]
- **原文：** Customers with no city recorded. Then try the same query with = NULL and explain the difference.
- **翻译：** 没有记录 city 的客户。然后用 `= NULL` 写同样的查询，并解释区别。
- **Expected 翻译：** 2 行（用 `= NULL` 时 0 行）。
- **参考写法：**
  ```sql
  SELECT * FROM customers WHERE city IS NULL;
  SELECT * FROM customers WHERE city = NULL;  -- 0 行
  ```
- **要做什么：** 解释：NULL 表示未知，不能用 `=` 比较，必须用 `IS NULL`。

### Q8 [L2]
- **原文：** The three most expensive products. Use LIMIT.
- **翻译：** 最贵的三个商品。使用 LIMIT。
- **Expected：** 3 行。
- **参考写法：** `SELECT * FROM products ORDER BY price DESC LIMIT 3;`

### Q9 [L2]
- **原文：** Customers who joined during 2024 and are not Bronze tier.
- **翻译：** 2024 年加入且不是 Bronze 等级的客户。
- **Expected：** 3 行。
- **参考写法：** `SELECT * FROM customers WHERE YEAR(joined_date) = 2024 AND tier <> 'Bronze';`

### Q10 [L3]
- **原文：** How many products are there in each category? Largest first.
- **翻译：** 每个类别有多少个商品？按数量从大到小。
- **Expected：** 5 行。
- **参考写法：** `SELECT category, COUNT(*) AS n FROM products GROUP BY category ORDER BY n DESC;`

### Q11 [L3]
- **原文：** Which categories have an average price above RM100? Show the average rounded to 2 decimals.
- **翻译：** 哪些类别的平均价格高于 RM100？平均值保留两位小数。
- **Expected：** 4 行。
- **参考写法：**
  ```sql
  SELECT category, ROUND(AVG(price), 2) AS avg_price
  FROM products
  GROUP BY category
  HAVING AVG(price) > 100;
  ```

### Q12 [L3]
- **原文：** The top 3 SKUs by units sold in Delivered orders. Use a subquery with IN to find the Delivered order numbers.
- **翻译：** 在 Delivered 订单中销量最高的 3 个 SKU。使用带 IN 的子查询找出 Delivered 的订单号。
- **Expected：** 3 行。
- **参考写法：**
  ```sql
  SELECT sku, SUM(qty) AS units
  FROM order_items
  WHERE order_no IN (SELECT order_no FROM orders WHERE status = 'Delivered')
  GROUP BY sku
  ORDER BY units DESC
  LIMIT 3;
  ```

### Q13 [Stretch]
- **原文：** For every customer, show full_name and the number of orders placed, including customers with no orders. (Preview of joins: look up LEFT JOIN.)
- **翻译：** 对每位客户显示 full_name 和下过的订单数，包括没有订单的客户。（连接查询预告：查阅 LEFT JOIN。）
- **Expected 翻译：** 20 行；其中 6 位客户有 0 笔订单。
- **参考写法：**
  ```sql
  SELECT c.full_name, COUNT(o.order_no) AS n_orders
  FROM customers c
  LEFT JOIN orders o ON c.cust_id = o.cust_id
  GROUP BY c.cust_id, c.full_name;
  ```

---

## 12. Part 8: Views (15 min)（第 8 部分：视图，15 分钟）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| The customer service team should see customers but not their email addresses. | 客服团队应该能看到客户，但不能看到他们的邮箱地址。 | 理解视图的用途：隐藏敏感列。 |
| The marketing team wants a summary per category. | 市场团队想要每个类别的汇总信息。 | 理解第二个视图用于聚合。 |

### Task 8.1
- **原文：** Create a view `v_customer_contact` with `cust_id`, `full_name`, `city`, `state` and `tier`. Query it for customers in Sarawak, then try to select `email` from the view.
- **翻译：** 创建视图 `v_customer_contact`，包含 `cust_id`、`full_name`、`city`、`state` 和 `tier`。查询其中 Sarawak 的客户，然后尝试从该视图中 SELECT `email`。
- **Checkpoint 翻译：** Sarawak 有 2 行；SELECT email 会报错。
- **参考写法：**
  ```sql
  CREATE VIEW v_customer_contact AS
  SELECT cust_id, full_name, city, state, tier FROM customers;

  SELECT * FROM v_customer_contact WHERE state = 'Sarawak';
  SELECT email FROM v_customer_contact;  -- 报错：视图中没有该列
  ```
- **要做什么：** 记录报错，说明视图只暴露定义的列。

### Task 8.2
- **原文：** Upgrade customer 3 to Silver through the view. Then query the base table customers. Did the change reach it? Why is this update allowed?
- **翻译：** 通过视图把客户 3 升级为 Silver。然后查询基表 customers。修改是否传到了基表？为什么允许这种更新？
- **参考写法：**
  ```sql
  UPDATE v_customer_contact SET tier = 'Silver' WHERE cust_id = 3;
  SELECT * FROM customers WHERE cust_id = 3;
  ```
- **要做什么：** 答案要点：变化会传到基表。因为这是简单的单表视图，没有聚合、DISTINCT、GROUP BY 等，且包含基表主键，所以可更新。

### Task 8.3
- **原文：** Create `v_category_summary` showing category, number of products and average price (2 decimals) per category. Then try `UPDATE v_category_summary SET n_products = 10 WHERE category = 'Home';`. What happens and why?
- **翻译：** 创建 `v_category_summary`，显示每个类别的类别名、商品数量和平均价格（两位小数）。然后尝试 `UPDATE v_category_summary SET n_products = 10 WHERE category = 'Home';`。会发生什么？为什么？
- **参考写法：**
  ```sql
  CREATE VIEW v_category_summary AS
  SELECT category, COUNT(*) AS n_products, ROUND(AVG(price), 2) AS avg_price
  FROM products
  GROUP BY category;

  UPDATE v_category_summary SET n_products = 10 WHERE category = 'Home';  -- 会失败
  ```
- **要做什么：** 记录错误：含 GROUP BY / 聚合函数的视图不可更新，因为无法把对汇总值的修改映射回单行基表数据。

### Task 8.4
- **原文：** Views are dynamic. Add product P018 'Sepak Takraw Ball', Sports, 35.00, stock 60, then query the Sports row of `v_category_summary` again. What changed?
- **翻译：** 视图是动态的。添加商品 P018 `'Sepak Takraw Ball'`，类别 Sports，价格 35.00，库存 60，然后再次查询 `v_category_summary` 的 Sports 行。发生了什么变化？
- **参考写法：**
  ```sql
  INSERT INTO products (sku, name, category, price, stock)
  VALUES ('P018', 'Sepak Takraw Ball', 'Sports', 35.00, 60);

  SELECT * FROM v_category_summary WHERE category = 'Sports';
  ```
- **要做什么：** 答案要点：n_products 增加 1，avg_price 被重新计算；视图本身不存数据，每次查询都从基表取最新结果。

---

## 13. Part 9: Exit ticket (10 min, individual)（第 9 部分：出门票，10 分钟，个人完成）

### Task 9.1
- **原文：** In one sentence, what is the difference between PRIMARY KEY and UNIQUE?
- **翻译：** 用一句话说明 PRIMARY KEY 和 UNIQUE 的区别。
- **要做什么：** 参考：PRIMARY KEY = UNIQUE + NOT NULL，每表最多一个（可为复合），用于唯一标识行；UNIQUE 保证列值不重复，但 MySQL 中允许多个 NULL，且每表可有多个。

### Task 9.2
- **原文：** Why did the first DELETE in Task 6.6 fail? Name the integrity rule.
- **翻译：** 为什么 Task 6.6 中的第一条 DELETE 失败了？说出完整性规则的名称。
- **要做什么：** 答案：引用完整性（referential integrity）——`order_items` 中仍有行通过外键引用订单 2512，父表行不能先删。

### Task 9.3
- **原文：** Why does `WHERE city = NULL` return no rows?
- **翻译：** 为什么 `WHERE city = NULL` 不返回任何行？
- **要做什么：** 答案：NULL 表示未知值，不能用 `=` 比较；任何与 NULL 的 `=` 比较结果都是 UNKNOWN，不是 TRUE，所以没有行被选中。应使用 `IS NULL`。

### Task 9.4
- **原文：** Match the SQL word to the relational model term: table, row, column, the set of allowed values of a column.
- **翻译：** 把 SQL 术语与关系模型术语配对：table（表）、row（行）、column（列）、the set of allowed values of a column（某列允许取值的集合）。
- **要做什么：** 配对：table → relation（关系）；row → tuple（元组）；column → attribute（属性）；allowed values → domain（域）。

### Task 9.5
- **原文：** Looking ahead to Week 9: in MongoDB an order document will hold its items inside it. Which KedaiKu table would no longer be needed as a separate collection, and what would you lose?
- **翻译：** 展望第 9 周：在 MongoDB 中，一个订单文档会把它的商品明细嵌入在文档内部。哪张 KedaiKu 表将不再需要作为单独的集合？你会失去什么？
- **要做什么：** 答案要点：`order_items` 不再需要单独集合。失去的是关系模型的规范化与约束：外键、复合主键、对明细行的独立查询/更新，以及避免数据冗余的机制；换来的是读取订单时一次拿到全部明细的便利。

---

## 14. What to submit（提交要求）

| 原文 | 逐句翻译 | 要做什么 |
|---|---|---|
| Your script file `kedaiku_<matricNo>.sql` with a comment above every task (Parts 2 to 8). | 你的脚本文件 `kedaiku_<学号>.sql`，每个任务上方都要有注释（第 2 到第 8 部分）。 | 检查每条 SQL 前都有 `-- Task X.Y` 注释。 |
| This answer sheet with Parts 1, 5 and 9 completed, and the short written answers in Parts 2, 3, 6, 7 and 8. | 这份答题纸：第 1、5、9 部分要完整填写；第 2、3、6、7、8 部分要写出简短文字答案。 | 把纸笔答案和简短回答填进答题纸。 |
| Submit both files to e-learning before the next class. | 在下节课前把两个文件都提交到 e-learning。 | 两个文件：`kedaiku_<学号>.sql` + 答题纸。 |

---

## 15. 总体行动清单（速查）

1. **准备**：安装/打开 MySQL Workbench，拿到 `kedaiku_data.sql`，新建并保存脚本 `kedaiku_<学号>.sql`。
2. **Part 1（纸笔）**：算度/基数，找超键/候选键/主键/备用键/复合键/外键，写四张表的关系模式。
3. **Part 2**：按依赖顺序建库、建四张表，所有表级约束命名；用 `SHOW TABLES` / `DESCRIBE` 验证。
4. **Part 3**：依次加 `phone`、改长度、加 `uq_phone`、删 `phone`，每步 DESCRIBE，并回答两个 why。
5. **Part 4**：整脚本运行 `kedaiku_data.sql`，四条 COUNT 对照 20/15/30/59。
6. **Part 5**：先预测 5.1–5.8 的成败与规则，再运行记录错误；5.9 清理新增客户；5.10 按三类完整性归类。
7. **Part 6**：永久修改，先 SELECT 后改：插 P016/P017、建 `restock_list`、改 P010 库存、改 P005 价格并同步订单行、删订单 2512、建 `vip_customers`；核对 17/29/58。
8. **Part 7**：写 13 条 SELECT，对照 Expected 行数，准备展示两条。
9. **Part 8**：建两个视图，验证 Sarawak 2 行、禁止选 email、视图更新传到基表、聚合视图不可更新、视图动态变化。
10. **Part 9**：个人完成 5 道简答题。
11. **提交**：SQL 脚本 + 答题纸，上传 e-learning。
