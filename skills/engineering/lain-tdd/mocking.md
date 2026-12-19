# When to Mock

Mock at **true external boundaries** only:

- Third-party APIs (payment, email, external SaaS)
- Time/randomness
- External file systems or OS facilities you cannot isolate locally

Don't mock:

- Your own classes/modules
- Internal collaborators
- Owned persistence (your database, migrations, cache, or queue) when the repository provides a local test instance, container fixture, or in-process engine
- Anything else you control

If no real persistence fixture exists and a stub or in-memory double is unavoidable, record what that seam misses (SQL dialect, schema migrations, unique/foreign-key constraints, serialization) in the cycle evidence instead of treating it as persistence proof.

## Designing for Mockability

At system boundaries, design interfaces that are easy to mock:

**1. Use dependency injection**

Pass external dependencies in rather than creating them internally:

```typescript
// Easy to mock
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.total);
}

// Hard to mock
function processPayment(order) {
  const client = new StripeClient(process.env.STRIPE_KEY);
  return client.charge(order.total);
}
```

**2. Prefer SDK-style interfaces over generic fetchers**

Create specific functions for each external operation instead of one generic function with conditional logic:

```typescript
// GOOD: Each function is independently mockable
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: data }),
};

// BAD: Mocking requires conditional logic inside the mock
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```

The SDK approach means:
- Each mock returns one specific shape
- No conditional logic in test setup
- Easier to see which endpoints a test exercises
- Type safety per endpoint
