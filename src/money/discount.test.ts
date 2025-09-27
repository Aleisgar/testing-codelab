import {describe,test,expect} from "vitest"
import type {MarketingCampaign} from "./marketing-campaign.ts";
import {Discount} from "./discount.ts";
import {Money} from "./money.ts";

const isCrazySalesDay: MarketingCampaign = {
    isActive() {
        return false
    },
    isCrazySalesDay(): boolean {
        return true
    }
}
const isNotCrazySalesDay: MarketingCampaign = {
    isActive() {
        return false
    },
    isCrazySalesDay(): boolean {
        return false
    }
}
const isActiveCampaign: MarketingCampaign = {
    isActive() {
        return true
    },
    isCrazySalesDay(): boolean {
        return false
    }
}
const money1000 = new Money(1000);
const money1005 = new Money(1005);
const money105 = new Money(105);
const money90 = new Money(90);
describe("when discounts are applied", () => {

    describe("if it is crazy sales day", () => {

        test("it should apply a 15% discount ", () => {
            const discount = new Discount(isCrazySalesDay)
            expect(discount.discountFor(money1000)).toEqual(new Money(850))
        })
    });
    describe("if net price is greater than 1000", () => {
        test("it should apply a discount of 10%", () => {
            const discount = new Discount(isNotCrazySalesDay)
            expect(discount.discountFor(money1005)).toEqual(new Money(904.5))
        });
        test("and it's crazy sales day it should apply a discount of 15%", () => {
            const discount = new Discount(isCrazySalesDay)
            expect(discount.discountFor(money1005)).toEqual(new Money(854.25))
        })
    });
    describe("if net price is greater than 100", () => {
        test("and campaign its active it should apply a discount of 5%", () => {
            const discount = new Discount(isActiveCampaign)
            expect(discount.discountFor(money105)).toEqual(new Money(99.75))

        });
        test("and campaign its active but is crazy sales day it should apply a discount of 15%", () => {
            const discount = new Discount(isCrazySalesDay)
            expect(discount.discountFor(money1005)).toEqual(new Money(854.25))
        })
    });
    describe("if none of the conditions for discount are met ", () => {
        const discount = new Discount(isNotCrazySalesDay)
        test("it should not apply any discount ", () => {
            expect(discount.discountFor(money90)).toEqual(money90)
        })
    })
})