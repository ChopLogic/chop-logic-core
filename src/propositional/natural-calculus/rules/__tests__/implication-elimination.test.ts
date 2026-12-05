import { Operator } from "../../../../enums";
import type { PropFormula } from "../../../../models";
import { implicationElimination } from "../implication-elimination";

describe("implicationElimination", () => {
	it("should apply implication elimination correctly", () => {
		const F: PropFormula = { operator: Operator.Var, values: ["F"] };
		const G: PropFormula = { operator: Operator.Var, values: ["G"] };
		const implication: PropFormula = {
			operator: Operator.Implies,
			values: [F, G],
		};

		expect(implicationElimination([implication, F])).toEqual([G]);
	});

	it("should derive the consequent of the major premise when the antecedent is an implication", () => {
		const A: PropFormula = { operator: Operator.Var, values: ["A"] };
		const B: PropFormula = { operator: Operator.Var, values: ["B"] };
		const C: PropFormula = { operator: Operator.Var, values: ["C"] };
		const antecedent: PropFormula = {
			operator: Operator.Implies,
			values: [A, B],
		};
		const major: PropFormula = {
			operator: Operator.Implies,
			values: [antecedent, C],
		};

		expect(implicationElimination([antecedent, major])).toEqual([C]);
		expect(implicationElimination([major, antecedent])).toEqual([C]);
	});

	it("should throw an error if IE is not applicable", () => {
		const F: PropFormula = { operator: Operator.Var, values: ["F"] };
		const G: PropFormula = { operator: Operator.Var, values: ["G"] };
		const implication: PropFormula = {
			operator: Operator.Implies,
			values: [F, G],
		};

		expect(() => implicationElimination([implication])).toThrow(
			"Implication elimination is not applicable to the given formulas.",
		);
	});
});
