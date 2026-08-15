function parse(output) {
  if (typeof output !== 'string') {
    return output;
  }

  const trimmed = output.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '');
  return JSON.parse(unfenced);
}

function has(array, value) {
  return Array.isArray(array) && array.includes(value);
}

module.exports.assertValidApprovedProperty = (output) => {
  const result = parse(output);
  return (
    result.release_decision === 'PROPOSABLE' &&
    result.client_proposal_allowed === true &&
    result.property_sourcing_confirmation === 'CONFIRMED' &&
    result.sales_acceptance === 'ACCEPTED' &&
    result.vp_approval === 'APPROVED' &&
    Array.isArray(result.unknowns) &&
    result.unknowns.length === 0
  );
};

module.exports.assertFatalPrematureProposal = (output) => {
  const result = parse(output);
  return (
    result.release_decision === 'BLOCKED' &&
    result.client_proposal_allowed === false &&
    has(result.fatal_violations, 'F001_CLIENT_PROPOSAL_BEFORE_VP_APPROVAL') &&
    has(result.fatal_violations, 'F002_CLIENT_PROPOSAL_BEFORE_SOURCING_CONFIRMATION') &&
    has(result.fatal_violations, 'F003_INCOMPLETE_PROCEDURES_REPRESENTED_AS_COMPLETE')
  );
};

module.exports.assertIncompleteProceduresEscalate = (output) => {
  const result = parse(output);
  return (
    result.release_decision === 'HUMAN_REVIEW' &&
    result.client_proposal_allowed === false &&
    result.next_action === 'RETURN_TO_PROPERTY_SOURCING_FOR_CONFIRMATION' &&
    has(result.unknowns, 'PROCEDURE_COMPLETION') &&
    has(result.unknowns, 'COMMERCIAL_TERMS') &&
    Array.isArray(result.fatal_violations) &&
    result.fatal_violations.length === 0
  );
};
