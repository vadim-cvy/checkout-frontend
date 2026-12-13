# Checkout - Frontend

Frontend integration of Stripe/Paypal/Braintree Checkout project.

_By Vadim Cherepenichev._

**Table of Contents:**

1. [Features](#features)
2. [Technologies Stack](#technologies-stack)

## 1. Features

- Agnostic to backend language and framework.
- Clean code architecture.

## 2. Technologies Stack

- TypeScript
- Googlepay
- Paypal

## 3. Development Guide

### 3.1. Keep Contracts Separate

It is up to you how to split modules into libs, but you still **MUST** keep contracts in separate libs.

Avoid this structure:

```
packages/
  your-package/
    your-lib/
      src/
        lib/
          abstract/
            your-contract.interface.ts
          your-implementation.class.ts
```

And use this structure instead:

```
packages/
  your-package/
    your-lib-contract/
      src/
        lib/
          abstract/
              your-contract.interface.ts
    your-lib-implementation/
      src/
        lib/
          your-implementation.class.ts
```

### 3.2. Modules Boundary Rules

Before you start, you must learn how [NX module boundaries enforcement](https://nx.dev/docs/features/enforce-module-boundaries) (tagging) works.

#### 3.2.1. Default Boundaries

This project uses an allowlist-based approach to libs dependency management. Hence all libraries are **private by default**. It means that default behavior for a lib is:

- it **can not** be imported by ANY other lib even inside one package;
- it **can not** import ANY other lib even inside one package.

Bellow you'll learn how to make your lib exposed to other libs from _YOUR PACKAGE_ as well as to other libs from _OTHER PACKAGES_ _(if needed)_.

#### 3.2.2. Setup Your Lib Boundaries _(required and optional predefined tags)_

- Your lib **MUST** have the following required **predefined** tags:
  - `package:YOUR_PACKAGE_NAME` - allows your lib to import other libs _(and vice versa)_ within a single package;
  - `type:*` - restricts your lib from importing other libs with inappropriate `type:*` tags _(and vice versa)_.
- Your lib **MAY** have the following optional **predefined** tags:
  - `package:YOUR_PACKAGE_NAME:public` - allows your lib to be imported by _OTHER PACKAGES_ _(if they added this tag to their boundary rules)_;
  - `package:OTHER_PACKAGE_NAME:public` - allows your lib to import other libs from _OTHER PACKAGE_ _(if they have this tag too)_;
- Your lib **MAY** have any number of your **custom** tags.

See predefined tags explanation bellow.

#### 3.2.3. Predefined Tag `package:YOUR_PACKAGE_NAME`

To let your lib to import other libs from _YOUR PACKAGE_ and vice versa, **EACH** lib in your package **MUST** have the `package:YOUR_PACKAGE_NAME` tag _(replace `YOUR_PACKAGE_NAME` with the actual name of your package)_.

> _**Example:**_
>
> _YOUR PACKAGE contains 2 libs:_
>
> - _`packages/your-awesome-package/lib-1`,_
> - _`packages/your-awesome-package/lib-2`,_
>
> _both of these libs **MUST** have the `package:your-awesome-package` tag._

_**Important:**_

_Whenever you create a new package (not lib) you **MUST** add a new rule to `@nx/enforce-module-boundaries` which you can find in `.oxlintrc.json` file._

_Your rule **MUST** look like this:_

```json
// .oxlintrc.json

// ...
// },
{
  "sourceTag": "package:YOUR_PACKAGE_NAME",
  "onlyDependOnLibsWithTags": [
    "package:YOUR_PACKAGE_NAME",
    "// other",
    "// tags",
    "// go",
    "// here",
  ]
},
// {
// ...
```

#### 3.2.4. Predefined Tag `type:*`

Each lib in your package **MUST** be tagged with **EXACTLY ONE** of the following `type:*` tags:

- `type:contract` - for libs defining contracts and abstractions;
- `type:impl:composition` - for libs implementing composition roots and use-cases;
- `type:impl:factory` - for libs implementing factories;
- `type:impl:factory-target` - for libs implementing classes that are supposed to be instantiated with a factory;
- `type:impl:general` - for other implementation libs.

`type:*` boundaries are enforced as specified in this table:

|                                                   | Your lib <br> `type:` <br> `impl:composition` | Your lib <br> `type:` <br> `impl:factory` | Your lib <br> `type:` <br> `impl:factory-target` | Your lib <br> `type:` <br> `impl:general` | Your lib <br> `type:` <br> `contract` |
| ------------------------------------------------- | :-------------------------------------------: | :---------------------------------------: | :----------------------------------------------: | :---------------------------------------: | :-----------------------------------: |
| **Can depend on** <br> `type:impl:composition`    |                      ✅                       |                    ❌                     |                        ❌                        |                    ❌                     |                  ❌                   |
| **Can depend on** <br> `type:impl:factory`        |                      ✅                       |                    ❌                     |                        ❌                        |                    ❌                     |                  ❌                   |
| **Can depend on** <br> `type:impl:factory-target` |                      ❌                       |                    ✅                     |                        ❌                        |                    ❌                     |                  ❌                   |
| **Can depend on** <br> `type:impl:general`        |                      ✅                       |                    ❌                     |                        ❌                        |                    ❌                     |                  ❌                   |
| **Can depend on** <br> `type:contract`            |                      ✅                       |                    ✅                     |                        ✅                        |                    ✅                     |                  ✅                   |

#### 3.2.5. Predefined Tag `package:YOUR_PACKAGE_NAME:public`

You **MAY** explicitly mark a lib from _YOUR PACKAGE_ as **public** to make it importable by libs from _OTHER PACKAGES_.

To make a lib from _YOUR PACKAGE_ public add the `package:YOUR_PACKAGE_NAME:public` tag to its tags _(replace `YOUR_PACKAGE_NAME` with the name of your lib. Ex: `package:your-awesome-package:public`)_.

> _**Note:**_
>
> _Adding this tag to a lib from YOUR PACKAGE makes it public, but OTHER PACKAGES still can't import it. To make import possible they must add YOUR `package:YOUR_PACKAGE_NAME:public` tag to THEIR boundary rules. You'll learn this in the next section (3.2.6)._

### 3.2.6. Importing Libs From _OTHER PACKAGES_

There are 2 conditions that should be met before you can import a lib from _OTHER PACKAGE_:

**Condition 1: The lib from _OTHER PACKAGE_ must be public.**

This is explained in the section above _(3.2.5)_.

**Condition 2: _YOUR PACKAGE_ must whitelist the _OTHER PACKAGE_ you want to import a lib from.**

You can whitelist the _OTHER PACKAGE_ public libs imports by adding the `package:OTHER_PACKAGE_NAME:public` tag to boundary rules of _YOUR PACKAGE_. Boundary rules are defined in `@nx/enforce-module-boundaries` which you can find in `.oxlintrc.json` file.

_YOUR PACKAGE_ boundary rules look like this at the moment:

```json
// .oxlintrc.json

// ...
{
  "sourceTag": "package:YOUR_PACKAGE_NAME",
  "onlyDependOnLibsWithTags": [
    "package:YOUR_PACKAGE_NAME",
    "// some",
    "// other",
    "// tags",
    "// here"
  ]
},
// ...
```

You should add the `package:OTHER_PACKAGE_NAME:public` tag inside `onlyDependOnLibsWithTags`. Now it looks like this:

```json
// .oxlintrc.json

// ...
{
  "sourceTag": "package:YOUR_PACKAGE_NAME",
  "onlyDependOnLibsWithTags": [
    "package:YOUR_PACKAGE_NAME",
    "package:OTHER_PACKAGE_NAME:public", // now we can import OTHER PACKAGE's public libs
    "// some",
    "// other",
    "// tags",
    "// here"
  ]
},
// ...
```
