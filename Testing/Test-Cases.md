# Scientific Calculator – Test Cases

## 1. Functional Testing

| Test Case | Input / Action | Expected Result |
|---|---|---|
| Addition | 10 + 20 | 30 |
| Subtraction | 20 - 5 | 15 |
| Multiplication | 5 * 4 | 20 |
| Division | 20 / 5 | 4 |
| Square | 5 → x² | 25 |
| Square Root | 25 → √ | 5 |
| Power | 2 ^ 3 | 8 |
| Sine | DEG mode, sin(30) | 0.5 |
| Cosine | DEG mode, cos(60) | 0.5 |
| Logarithm | log(100) | 2 |
| Natural Log | ln(1) | 0 |
| Brackets | (5+3)*2 | 16 |

## 2. Error Testing

| Test Case | Input / Action | Expected Result |
|---|---|---|
| Division by Zero | 10 / 0 | Error |
| Negative Square Root | -9 → √ | Error |
| Invalid Logarithm | -5 → log | Error |
| Empty Calculation | Click = without input | Error |

## 3. User Interface Testing

- Check that all calculator buttons are visible.
- Check that the DEG/RAD button changes modes.
- Check that AC clears the display.
- Check that DEL removes the last character.
- Check that the calculator works on smaller screens.

## 4. Test Results

Run each test and update its status as **Pass** or **Fail**.

## 5. Conclusion

The scientific calculator is tested for basic arithmetic, scientific functions, error handling, and user interface behaviour.