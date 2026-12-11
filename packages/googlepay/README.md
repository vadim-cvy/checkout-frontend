# `packages/googlepay/`

A set of util libs to help you load and use googlepay's payments client.

**Features:**

- Validates googlepay core script is presented and successfully loaded;
- Guarantees the same googlepay api version for all requests made from a single payments client instance.

## Usage Guide

### 0. Prepare an initial code snippet

```ts
import type { TGooglepayPaymentsClientCreationResult } from "googlepay-payments-client-factory-contract";

const createGooglepayPaymentsClient =
  (): Promise<TGooglepayPaymentsClientCreationResult> => {
    // we'll implement it soon
  };
```

### 1. Add the googlepay core `<script>` tag

This package requires googlepay core script _(https://pay.google.com/gp/p/js/pay.js)_ which must be loaded via `<script src="...">` according to the google docs. `import` statement won't work.

This package does not create googlepay core `<script>` automatically. Instead, it puts `<script>` creation on your shoulders to give you an optimization freedom.

There are 2 ways how googlepay core `<script>` can be added on your page:

1. You can either create it dynamically in browser during runtime
   - Use this approach if you **DON'T** render your checkout component right away after the page is loaded.
2. Or you can put it into HTML on your backend.
   - Use this approach if you **DO** render your checkout component right away after the page is loaded.

#### Approach 1: create google core `<script>` tag dynamically in browser during runtime:

Add the following code before `createGooglepayPaymentsClient` function definition:

```ts
const appendGooglepayCoreScriptEl = (): void => {
  const scriptEl = document.createElement("script");
  scriptEl.src = "https://pay.google.com/gp/p/js/pay.js";
  scriptEl.async = true;
  document.appendChild(scriptEl);
};
```

Then add this line inside the `createGooglepayPaymentsClient` function body:

```ts
const coreScriptEl = appendGooglepayCoreScriptEl();
```

#### Approach 2: put google core `<script>` tag into HTML on your backend:

Put this inside the `<head>` tag or `<body>` tag on your backend **BEFORE YOUR APP `<script>`**:

```html
<script src="https://pay.google.com/gp/p/js/pay.js" async />
```

Also put this inside the `<head>` tag on your backend:

```html
<link href="https://pay.google.com/gp/p/js/pay.js" rel="preload" rel="script" />
```

Your frontend code snippet remains without changes at the moment with this approach.

### 2. Create googlepay core script validator

Payments client factory (which we'll implement soon) requires googlepay core script validator as a dependency. Factory will use this validator to ensure that the googlepay core script appears on the page and it was (or will be) successfully loaded.

Add an import:

```ts
import { GooglepayCoreScriptValidator } from "googlepay-core-script-validator";
```

Then add this code into the `createGooglepayPaymentsClient` function body after any other code in there (if any):

```ts
const coreScriptValidator = new GooglepayCoreScriptValidator({
  maxWaitScriptLoadTimeMs: 10_000, // you can adjust this number
});
```

_Note: validation hasn't happen yet. It will happen only inside the payments client factory._

### 3. Create payments client factory

Now let's create the payments client factory which we will use to create the payments client later.

Add an import:

```ts
import { GooglepayPaymentsClientFactory } from "googlepay-payments-client-factory";
```

Then add this line into the `createGooglepayPaymentsClient` function body after any other code in there:

```ts
const factory = new GooglepayPaymentsClientFactory({ coreScriptValidator });
```

### 4. Prepare payments client options

Payments client supports all of its original options _([see googlepay docs](https://developers.google.com/pay/api/web/reference/client#PaymentsClient))_ and requires an extra option called `apiRequestBasePrams`.

Params set in `apiRequestBaseParams` will be used by the client in each googlepay api request.

Now let's get back to the code.

Add imports:

```ts
import type { TGooglepayPaymentsClientOriginalOptions } from "googlepay-payments-client";
import type { IGooglepayApiRequestBaseParams } from "googlepay-api-request-base-params-contract";
```

Then add the following code into the `createGooglepayPaymentsClient` function body after any other code in there:

```ts
const originalOptions: TGooglepayPaymentsClientOriginalOptions = {
  // put original options here
};

const apiRequestBaseParams: IGooglepayApiRequestBaseParams = {
  apiVersion: 2,
  apiVersionMinor: 0,
};
```

### 5. Create payments client

It's time to create the payments client!

Add this code into the `createGooglepayPaymentsClient` function body after any other code in there:

```ts
return factory.createPaymentsClient({
  originalOptions,
  apiRequestBaseParams,
});
```

### 6. Invoke your `createGooglepayPaymentsClient` function

Add the following line after the `createGooglepayPaymentsClient` function definition.

```ts
const googlepayPaymentsClientCreationResult =
  await createGooglepayPaymentsClient();
```

### 7. Handle `createGooglepayPaymentsClient` result

It is up to you how to handle the result.

If googlepay is not critical for you and your app supports payment methods which are not related to googlepay, than you probably want to log an error and let the other payment methods work:

```ts
if (googlepayPaymentsClientCreationResult.isSuccess) {
  const googlepayPaymentsClient =
    googlepayPaymentsClientCreationResult.paymentsClient;

  // init googlepay-related payments
} else {
  console.error(
    `CRITICAL ERROR: ${googlepayPaymentsClientCreationResult.message}`,
  );
}

// init payments NOT related to googlepay
```

And if your app supports only googlepay-related payment methods, than you probably want something like this:

```ts
if (!googlepayPaymentsClientCreationResult.isSuccess) {
  const userFriendlyMessage =
    "We can't accept payments at the moment. Please try later.";
  alert(userFriendlyMessage);

  throw new Error(
    `CRITICAL ERROR: ${googlepayPaymentsClientCreationResult.message}`,
  );
}
```

### 8. Check the resulting code

Your HTML served from backend _(only in case you proceeded with adding googlepay core `<script>` tag on backend)_:

```html
<link href="https://pay.google.com/gp/p/js/pay.js" rel="preload" rel="script" />
<script src="https://pay.google.com/gp/p/js/pay.js" async />
```

Your TS:

```ts
import type { TGooglepayPaymentsClientCreationResult } from "googlepay-payments-client-factory-contract";
import { GooglepayCoreScriptValidator } from "googlepay-core-script-validator";
import { GooglepayPaymentsClientFactory } from "googlepay-payments-client-factory";
import type { TGooglepayPaymentsClientOriginalOptions } from "googlepay-payments-client";
import type { IGooglepayApiRequestBaseParams } from "googlepay-api-request-base-params-contract";

// You have this function only in case you proceeded with runtime googlepay core <script> tag creation.
const appendGooglepayCoreScriptEl = (): void => {
  const scriptEl = document.createElement("script");
  scriptEl.src = "https://pay.google.com/gp/p/js/pay.js";
  scriptEl.async = true;
  document.head.appendChild(scriptEl);
};

const createGooglepayPaymentsClient =
  (): Promise<TGooglepayPaymentsClientCreationResult> => {
    // You have this line only in case you proceeded with runtime googlepay core <script> tag creation.
    appendGooglepayCoreScriptEl();

    const coreScriptValidator = new GooglepayCoreScriptValidator({
      maxWaitScriptLoadTimeMs: 10_000, // you can adjust this number
    });

    const factory = new GooglepayPaymentsClientFactory({ coreScriptValidator });

    const originalOptions: TGooglepayPaymentsClientOriginalOptions = {
      // put original options here
    };

    const apiRequestBaseParams: IGooglepayApiRequestBaseParams = {
      apiVersion: 2,
      apiVersionMinor: 0,
    };

    return factory.createPaymentsClient({
      originalOptions,
      apiRequestBaseParams,
    });
  };

const googlepayPaymentsClientCreationResult =
  await createGooglepayPaymentsClient();

if (googlepayPaymentsClientCreationResult.isSuccess) {
  const googlepayPaymentsClient =
    googlepayPaymentsClientCreationResult.paymentsClient;

  // init googlepay-related payments
} else {
  console.error(
    `CRITICAL ERROR: ${googlepayPaymentsClientCreationResult.message}`,
  );
}

// init payments NOT related to googlepay
```

### 9. Use payments client

You can use payments client the same way you would do it with the original one. See [google docs](https://developers.google.com/pay/api/web/reference/client) to learn more.
