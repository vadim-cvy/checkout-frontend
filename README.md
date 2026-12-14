# Checkout - Frontend

Frontend implementation of the Checkout project, supporting Stripe, PayPal, and Braintree.

_By Vadim Cherepenichev._

**Table of Contents:**

- 1. [Features](#1-features)
- 2. [Technology Stack](#2-technology-stack)
- 3. [Glossary](#3-glossary)
- 4. [Module Boundary Rules Guide](#4-module-boundary-rules-guide)
  - 4.1. [Overview](#41-overview)
  - 4.2. [Tag Your Lib With Predefined Tags](#42-tag-your-lib-with-predefined-tags)
    - 4.2.1. [Overview](#421-overview)
    - 4.2.2. [`package:YOUR_PACKAGE_NAME`](#422-packageyour_package_name)
    - 4.2.3. [`type:*`](#423-type)
  - 4.3. [Boundary Rules for a New Package](#43-boundary-rules-for-a-new-package)

## 1. Features

- Independent of the backend programming language and framework.
- Clean code architecture.

## 2. Technology Stack

- **Programming language** — TypeScript
- **Development tools** — Nx, Oxlint
- **Payment integrations** — Google Pay, PayPal

## 3. Glossary

**MUST** indicates a requirement. **MUST NOT** indicates a prohibition. **SHOULD** indicates a recommendation. **MAY** indicates an option.

## 4. Module Boundary Rules Guide

### 4.1. Overview

> _**NOTE:**_
>
> _Before you begin, familiarize yourself with [Nx module boundaries enforcement](https://nx.dev/docs/features/enforce-module-boundaries)._

This project uses an allowlist to manage lib dependencies. Which means libs **with no tags assigned** to them:

- **cannot import** any other lib;
- **cannot be imported** by any other lib.

The following sections explain how to allow cross-lib dependencies.

### 4.2. Tag Your Lib With Predefined Tags

#### 4.2.1 Overview

There are 2 **required** predefined tags that you **MUST** assign to your lib:

- `package:PACKAGE_NAME` - Unites libs of **the same package**;
- `type:*` - Enforces SOLID Principles.

#### 4.2.2. `package:YOUR_PACKAGE_NAME`

`package:YOUR_PACKAGE_NAME` allows libs within **the same package** to import each other.

**EACH** lib in your package **MUST** have the `package:YOUR_PACKAGE_NAME` tag _(replace `YOUR_PACKAGE_NAME` with the lower-case-dash-separated-name of your package)_.

> _**Example:**_
>
> _Consider a package containing two libs._
>
> - _`packages/your-awesome-package/lib-1`_
> - _`packages/your-awesome-package/lib-2`_
>
> _Both libs **MUST** have the `package:your-awesome-package` tag._

#### 4.2.3. `type:*`

> _**HINT:**_
>
> _Before you begin, familiarize yourself with [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)._

Type tags are supposed to help the project to follow the Clean Code architecture and enforce SOLID Principles.

Each lib in your package **MUST** have **EXACTLY ONE** of the following `type:*` tags.

| Tag                        | Lib Purpose                                     |
| -------------------------- | ----------------------------------------------- |
| `type:contract`            | Defines contracts (abstractions).               |
| `type:impl:composition`    | Implements a composition root or an use case.   |
| `type:impl:factory`        | Implements a factory.                           |
| `type:impl:factory-target` | Implements class(es) instantiated by a factory. |
| `type:impl:general`        | Contains other implementations.                 |

Type tags have boundary constraints, which means that your lib of a certain type can import only libs of a few specific types. The table bellow represents these constraints:

| Your Lib ↓ / Can depend on → | Composition | Factory | Factory target | General | Contract |
| ---------------------------- | :---------: | :-----: | :------------: | :-----: | :------: |
| **Composition**              |     ✅      |   ✅    |       ❌       |   ✅    |    ✅    |
| **Factory**                  |     ❌      |   ❌    |       ✅       |   ❌    |    ✅    |
| **Factory target**           |     ❌      |   ❌    |       ❌       |   ❌    |    ✅    |
| **General**                  |     ❌      |   ❌    |       ❌       |   ❌    |    ✅    |
| **Contract**                 |     ❌      |   ❌    |       ❌       |   ❌    |    ✅    |

> _**HINT:**_
>
> _If your lib needs functionality from another lib it **cannot** import according to the type dependency restrictions, then it **SHOULD** depend on a contract while implementation **SHOULD** be supplied from a composition root._

### 4.3. Boundary Rules for a New Package

Whenever you create a new package _(read as: "the first lib inside a new package")_ you **MUST** add a package-level dependency constraint to the `@nx/enforce-module-boundaries` rule in `/.oxlintrc.json` file at the project root:

```diff
{
  "rules": {
    "@nx/enforce-module-boundaries": [
      "error",
      {
        "depConstraints": [
          // ...other rules
+         {
+           "sourceTag": "package:YOUR_PACKAGE_NAME",
+           "onlyDependOnLibsWithTags": [
+             "package:YOUR_PACKAGE_NAME",
+           ],
+         },
          // ...other rules
        ]
      }
    ]
  }
}
```

Replace `YOUR_PACKAGE_NAME` with a lower-case-dash-separated-name of your package.

> _**Note:**_
>
> _Creating a lib within an **existing package** does not require a new package-level constraint._
