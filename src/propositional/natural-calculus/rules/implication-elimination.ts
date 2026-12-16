import { Operator } from "../../../enums";
import type { PropFormula } from "../../../models";
import {
	arePropFormulasStructurallyEqual,
	isImplicationEliminationApplicable,
} from "../../validators";

/**
 * Applies the rule of Implication Elimination.
 *
 * Given an implication (A => B) and its antecedent A,
 * it derives the consequent B.
 *
 * @param formulas An array of propositional formulas.
 * @returns {[PropFormula]} A tuple containing the inferred formula.
 * @throws {Error} if implication elimination is not applicable.
 */
export function implicationElimination(formulas: PropFormula[]): [PropFormula] {
	if (!isImplicationEliminationApplicable(formulas)) {
		throw new Error(
			"Implication elimination is not applicable to the given formulas.",
		);
	}

	const [first, second] = formulas;
	const implicationFormula =
		first.operator === Operator.Implies &&
		arePropFormulasStructurallyEqual([first.values[0] as PropFormula, second])
			? first
			: second;

	return [implicationFormula.values[1] as PropFormula];
}
