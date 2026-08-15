export default class ContractProvider {
  id() {
    return 'workflowbench:contract-provider';
  }

  async callApi() {
    return {
      error: 'This contract-validation suite requires providerOutput on every test case.',
    };
  }
}
