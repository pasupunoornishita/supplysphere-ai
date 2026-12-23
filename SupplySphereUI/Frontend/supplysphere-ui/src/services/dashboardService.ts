import { getCompanies } from "./companyService";
import { getVendors } from "./vendorService";
import { getRFQs } from "./rfqService";
import { getQuotations } from "./quotationService";

export const getDashboardCounts =
  async () => {
    const [
      companies,
      vendors,
      rfqs,
      quotations,
    ] = await Promise.all([
      getCompanies(),
      getVendors(),
      getRFQs(),
      getQuotations(),
    ]);

    return {
      companies: companies.length,
      vendors: vendors.length,
      rfqs: rfqs.length,
      quotations: quotations.length,
    };
  };