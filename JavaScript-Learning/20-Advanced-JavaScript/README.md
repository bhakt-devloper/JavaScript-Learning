# 20. Advanced JavaScript
Objects inherit through the prototype chain; `class` is cleaner syntax over it.
Memory is freed automatically once a value can no longer be reached.

## Files
- [`01-prototypes.js`](01-prototypes.js): Every object can inherit from another object: its prototype
- [`02-prototype-chain.js`](02-prototype-chain.js): Lookup walks object -> prototype -> ... -> null
- [`03-prototypal-inheritance.js`](03-prototypal-inheritance.js): Objects inheriting from objects; own properties shadow inherited ones
- [`04-constructor-functions.js`](04-constructor-functions.js): Called with new: creates an object, links the prototype, returns it
- [`05-classes.js`](05-classes.js): Class syntax: methods go on the prototype
- [`06-objects-and-classes.js`](06-objects-and-classes.js): Literal for one-off data; class for many objects with shared behaviour
- [`07-inheritance.js`](07-inheritance.js): extends and super
- [`08-encapsulation.js`](08-encapsulation.js): Private fields (#) cannot be touched from outside
- [`09-static-methods.js`](09-static-methods.js): static members belong to the class, not instances
- [`10-getters-setters.js`](10-getters-setters.js): Accessors look like properties but run code
- [`11-iterators.js`](11-iterators.js): Iterable: has [Symbol.iterator] returning { next() }
- [`12-generators.js`](12-generators.js): function* pauses at yield and resumes on next()
- [`13-weakmap-weakset.js`](13-weakmap-weakset.js): Weak collections hold object keys without preventing garbage collection
- [`14-map-set.js`](14-map-set.js): Map: any key type, keeps order, has size. Set: unique values.
- [`15-garbage-collection.js`](15-garbage-collection.js): Values are collected when unreachable from roots (globals, stack, closures)
- [`16-memory-management.js`](16-memory-management.js): Common leaks: forgotten timers, listeners, endless caches, accidental globals
- [`practice-questions.js`](practice-questions.js)
