# Example 5 - Non Serializable Result

Temporal serializes activity results into JSON before sending them to the workflow.
This means only JSON-serializable values can be safely returned.

https://docs.temporal.io/dataconversion#default-data-converter

| Type          | Safe to Return? | Fix if Not Safe                         |
| ------------- | --------------- | --------------------------------------- |
| `string`      | ✅ Yes          | -                                       |
| `number`      | ✅ Yes          | -                                       |
| `boolean`     | ✅ Yes          | -                                       |
| `null`        | ✅ Yes          | -                                       |
| `undefined`   | ✅ Yes          | -                                       |
| `Object ({})` | ✅ Yes          | -                                       |
| `Array ([])`  | ✅ Yes          | -                                       |
| `Map`         | ❌ No           | Convert using `Object.fromEntries(map)` |
| `Set`         | ❌ No           | Convert using `Array.from(set)`         |
| `BigInt`      | ❌ No           | Convert using `.toString()`             |
| `Function`    | ❌ No           | Cannot be serialized                    |
| `Symbol`      | ❌ No           | Cannot be serialized                    |

The return value will be an unexpected type

## When Should We Expect This to Happen?

1. Wrong return types from activities and workflows
