const { BasicMath } = require('advanced-math-kit')

// The development wrapper includes memory usage alongside the result.
const power = (...args) => {
    const value = BasicMath.power(...args)
    return process.env.NODE_ENV === 'development' ? value.result : value
}

describe('power function', () => {
    test.each([
        [2, 3, 8],
        [-2, 3, -8],
        [-2, 4, 16],
        [2, -3, 0.125],
        [9, 0.5, 3],
        [0.5, 2, 0.25],
        [0, 3, 0],
        [4, 0, 1],
        [0, 0, 1],
    ])('%p raised to %p is %p', (base, exponent, expected) => {
        expect(power(base, exponent)).toBe(expected)
    })

    test('requires exactly two arguments', () => {
        expect(() => power()).toThrow('Exactly two arguments')
        expect(() => power(2)).toThrow('Exactly two arguments')
        expect(() => power(2, 3, 4)).toThrow('Exactly two arguments')
    })

    test.each([NaN, Infinity, -Infinity, undefined, null, '2'])('rejects %p in either position', value => {
        expect(() => power(value, 2)).toThrow('finite numbers')
        expect(() => power(2, value)).toThrow('finite numbers')
    })

    test('rejects division by zero and non-real results', () => {
        expect(() => power(0, -1)).toThrow('Cannot divide by 0')
        expect(() => power(-4, 0.5)).toThrow(RangeError)
    })

    test('warns on overflow', () => {
        const warning = jest.spyOn(console, 'warn').mockImplementation(() => {})
        try {
            expect(power(Number.MAX_VALUE, 2)).toBe(Infinity)
            expect(warning).toHaveBeenCalledWith(expect.stringContaining('power() answer is Infinity'))
        } finally {
            warning.mockRestore()
        }
    })
})

describe('laws of exponents', () => {
    const a = 2, b = 4, m = 3, n = 2

    test('product of powers with the same base', () => {
        expect(power(a, m) * power(a, n)).toBe(power(a, m + n))
    })

    test('quotient of powers with the same base', () => {
        expect(power(a, m) / power(a, n)).toBe(power(a, m - n))
    })

    test('power of a power', () => {
        expect(power(power(a, m), n)).toBe(power(a, m * n))
    })

    test('power of a product', () => {
        expect(power(a * b, n)).toBe(power(a, n) * power(b, n))
    })

    test('power of a quotient', () => {
        expect(power(a / b, n)).toBe(power(a, n) / power(b, n))
    })
})
