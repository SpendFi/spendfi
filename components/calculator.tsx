"use client"

import React, {useState} from "react"
import Image from "next/image"
import {Button} from "./ui/button"

// Reusable Currency Input Component
interface CurrencyInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  currency: string
  onCurrencyChange: (currency: string) => void
  currencyOptions: Array<{value: string; label: string; icon: string}>
  isReadOnly?: boolean
  className?: string
}

const CurrencyInput = ({
  label,
  value,
  onChange,
  currency,
  onCurrencyChange,
  currencyOptions,
  isReadOnly = false,
  className,
}: CurrencyInputProps) => {
  const currentCurrency = currencyOptions.find((opt) => opt.value === currency)

  return (
    <div
      className={`flex flex-col px-3 sm:px-4 md:px-5 pt-3 sm:pt-4 pb-6 sm:pb-8 md:pb-10 border border-text-primary gap-0 sm:gap-1 lg:gap-3 xl:gap-5 ${
        className || ""
      }`}
    >
      <label
        htmlFor={`${label.toLowerCase()}-amount`}
        className="text-sm sm:text-base font-medium"
      >
        {label}
      </label>
      <div className="flex items-center justify-between gap-0 sm:gap-1 md:gap-4">
        <input
          id={`${label.toLowerCase()}-amount`}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold bg-transparent outline-none border-none w-full focus:outline-none"
          placeholder="0.00"
          readOnly={isReadOnly}
          aria-label={`${label} amount`}
        />

        <div className="flex justify-between items-center gap-0 sm:gap-3 bg-light-blue rounded-full p-1 pr-2 sm:pr-3 shadow-[0_8px_12px_rgba(0,0,0,0.06)] min-w-[100px] sm:min-w-[120px] md:min-w-32">
          <div className="bg-white/60 rounded-full py-1.5 sm:py-2 md:py-2.5 px-2 sm:px-2.5 md:px-3 flex items-center justify-center shrink-0">
            <span className="text-sm sm:text-base font-extrabold leading-none">
              {currentCurrency?.icon || "?"}
            </span>
          </div>

          <select
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className="bg-transparent text-sm sm:text-base font-semibold outline-none cursor-pointer appearance-none pr-2 sm:pr-3 focus:outline-none max-w-[50px] sm:max-w-none touch-manipulation"
            aria-label={`${label} currency`}
          >
            {currencyOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-4 h-4 sm:w-5 sm:h-5 -ml-3 sm:-ml-4 pointer-events-none shrink-0"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 9l6 6 6-6"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

// Main Calculator Component
const Calculator = () => {
  const [sellAmount, setSellAmount] = useState<string>("13.000")
  const [sellCurrency, setSellCurrency] = useState<string>("USD")
  const [buyCurrency, setBuyCurrency] = useState<string>("BTC")
  const [buyAmount, setBuyAmount] = useState<string>("0.32")

  // All available currencies (both fiat and crypto)
  const allCurrencies = [
    {value: "USD", label: "USD", icon: "$"},
    {value: "EUR", label: "EUR", icon: "€"},
    {value: "GBP", label: "GBP", icon: "£"},
    {value: "NGN", label: "NGN", icon: "₦"},
    {value: "BTC", label: "BTC", icon: "₿"},
    {value: "ETH", label: "ETH", icon: "Ξ"},
    {value: "USDT", label: "USDT", icon: "₮"},
  ]

  const handleSwap = () => {
    // Swap currencies and amounts
    const tempCurrency = sellCurrency
    const tempAmount = sellAmount

    setSellCurrency(buyCurrency)
    setSellAmount(buyAmount)
    setBuyCurrency(tempCurrency)
    setBuyAmount(tempAmount)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <div className="flex items-center justify-center sm:justify-end px-0">
      <div className="w-full max-w-[380px] sm:max-w-md">
        <form
          onSubmit={handleSubmit}
          className="shadow-lg sm:shadow-xl"
          aria-label="Currency exchange form"
        >
          <div className="relative flex flex-col mb-1">
            {/* Sell Section */}
            <CurrencyInput
              label="Sell"
              value={sellAmount}
              onChange={setSellAmount}
              currency={sellCurrency}
              onCurrencyChange={setSellCurrency}
              currencyOptions={allCurrencies}
              className="mb-1"
            />

            {/* Swap Button */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={handleSwap}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[45px] h-[45px] sm:w-[50px] sm:h-[50px] md:w-[55px] md:h-[55px] bg-white p-1.5 sm:p-2 shadow-md border border-text-primary hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-hero-gradient-end flex items-center justify-center"
                aria-label="Swap currencies"
              >
                <Image
                  src="/icons/swap.png"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Buy Section */}
            <CurrencyInput
              label="Buy"
              value={buyAmount}
              onChange={setBuyAmount}
              currency={buyCurrency}
              onCurrencyChange={setBuyCurrency}
              currencyOptions={allCurrencies}
              isReadOnly={false}
              className="mb-1"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full sm:py-3 md:py-4 lg:py-5 text-xl md:text-2xl"
            aria-label="Execute exchange"
          >
            Buy
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Calculator
