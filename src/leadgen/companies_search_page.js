// src/pages/dashboard/companies.jsx
import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
  Input,
  Select,
  Option,
  Alert,
  Spinner,
  Chip,
  IconButton,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  EyeIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";
import apiService from "@/services/api";

export function Companies() {
  const [searchParams, setSearchParams] = useState({
    q: "",
    status: "active",
    sic_codes: "",
    incorporated_from: "",
    incorporated_to: "",
    size: 25,
  });
  
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [companyDetails, setCompanyDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const handleInputChange = (name, value) => {
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Filter out empty parameters
      const params = Object.entries(searchParams).reduce((acc, [key, value]) => {
        if (value && value !== "") {
          acc[key] = value;
        }
        return acc;
      }, {});

      const results = await apiService.searchCompanies(params);
      setSearchResults(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewCompany = async (companyNumber) => {
    setSelectedCompany(companyNumber);
    setLoadingDetails(true);
    setError("");

    try {
      const details = await apiService.getCompany(companyNumber);
      setCompanyDetails(details);
    } catch (err) {
      setError(`Failed to load company details: ${err.message}`);
      setCompanyDetails(null);
    } finally {
      setLoadingDetails(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "green";
      case "dissolved": return "red";
      case "liquidation": return "orange";
      default: return "gray";
    }
  };

  return (
    <div className="mt-12 mb-8 flex flex-col gap-12">
      <Card>
        <CardHeader variant="gradient" color="gray" className="mb-8 p-6">
          <Typography variant="h6" color="white">
            Company Search
          </Typography>
        </CardHeader>
        <CardBody className="px-6 pt-0 pb-6">
          {error && (
            <Alert color="red" className="mb-4">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSearch} className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <Input
                label="Company Name"
                value={searchParams.q}
                onChange={(e) => handleInputChange("q", e.target.value)}
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
              />
              
              <Select
                label="Company Status"
                value={searchParams.status}
                onChange={(value) => handleInputChange("status", value)}
              >
                <Option value="active">Active</Option>
                <Option value="dissolved">Dissolved</Option>
                <Option value="liquidation">Liquidation</Option>
                <Option value="receivership">Receivership</Option>
                <Option value="administration">Administration</Option>
              </Select>

              <Input
                label="SIC Codes (comma separated)"
                value={searchParams.sic_codes}
                onChange={(e) => handleInputChange("sic_codes", e.target.value)}
                placeholder="e.g., 62012, 70229"
              />

              <Input
                label="Incorporated From"
                type="date"
                value={searchParams.incorporated_from}
                onChange={(e) => handleInputChange("incorporated_from", e.target.value)}
              />

              <Input
                label="Incorporated To"
                type="date"
                value={searchParams.incorporated_to}
                onChange={(e) => handleInputChange("incorporated_to", e.target.value)}
              />

              <Select
                label="Results per page"
                value={searchParams.size.toString()}
                onChange={(value) => handleInputChange("size", parseInt(value))}
              >
                <Option value="10">10</Option>
                <Option value="25">25</Option>
                <Option value="50">50</Option>
                <Option value="100">100</Option>
              </Select>
            </div>

            <Button 
              type="submit" 
              className="flex items-center gap-3"
              loading={loading}
              disabled={loading}
            >
              <MagnifyingGlassIcon strokeWidth={2} className="h-4 w-4" />
              {loading ? "Searching..." : "Search Companies"}
            </Button>
          </form>

          {/* Search Results */}
          {searchResults && (
            <div className="mt-8">
              <Typography variant="h6" className="mb-4">
                Search Results ({searchResults.total_results} companies found)
              </Typography>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] table-auto">
                  <thead>
                    <tr>
                      {["Company", "Number", "Status", "Incorporated", "Address", "Actions"].map((el) => (
                        <th key={el} className="border-b border-blue-gray-50 py-3 px-5 text-left">
                          <Typography
                            variant="small"
                            className="text-[11px] font-bold uppercase text-blue-gray-400"
                          >
                            {el}
                          </Typography>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.items?.map((company, index) => (
                      <tr key={company.company_number} className="even:bg-blue-gray-50/50">
                        <td className="py-3 px-5">
                          <div className="flex items-center gap-4">
                            <BuildingOfficeIcon className="h-6 w-6 text-blue-gray-400" />
                            <Typography variant="small" color="blue-gray" className="font-semibold">
                              {company.title}
                            </Typography>
                          </div>
                        </td>
                        <td className="py-3 px-5">
                          <Typography variant="small" className="text-xs font-medium text-blue-gray-600">
                            {company.company_number}
                          </Typography>
                        </td>
                        <td className="py-3 px-5">
                          <Chip
                            variant="gradient"
                            color={getStatusColor(company.company_status)}
                            value={company.company_status}
                            className="py-0.5 px-2 text-[11px] font-medium w-fit"
                          />
                        </td>
                        <td className="py-3 px-5">
                          <Typography variant="small" className="text-xs font-medium text-blue-gray-600">
                            {formatDate(company.date_of_creation)}
                          </Typography>
                        </td>
                        <td className="py-3 px-5">
                          <Typography variant="small" className="text-xs font-medium text-blue-gray-600">
                            {company.address?.locality || "N/A"}
                          </Typography>
                        </td>
                        <td className="py-3 px-5">
                          <IconButton
                            variant="text"
                            color="blue-gray"
                            onClick={() => handleViewCompany(company.company_number)}
                          >
                            <EyeIcon className="h-4 w-4" />
                          </IconButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Company Details Modal/Card */}
      {selectedCompany && (
        <Card>
          <CardHeader variant="gradient" color="blue" className="mb-8 p-6">
            <Typography variant="h6" color="white">
              Company Details - {selectedCompany}
            </Typography>
          </CardHeader>
          <CardBody className="px-6 pt-0 pb-6">
            {loadingDetails ? (
              <div className="flex justify-center py-8">
                <Spinner className="h-8 w-8" />
              </div>
            ) : companyDetails ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Typography variant="h6" className="mb-4">Company Information</Typography>
                  <div className="space-y-3">
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        Company Name:
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-600">
                        {companyDetails.company_name}
                      </Typography>
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        Company Number:
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-600">
                        {companyDetails.company_number}
                      </Typography>
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        Status:
                      </Typography>
                      <Chip
                        variant="gradient"
                        color={getStatusColor(companyDetails.company_status)}
                        value={companyDetails.company_status}
                        className="py-0.5 px-2 text-[11px] font-medium w-fit mt-1"
                      />
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        Incorporation Date:
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-600">
                        {formatDate(companyDetails.date_of_creation)}
                      </Typography>
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        Company Type:
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-600">
                        {companyDetails.type || "N/A"}
                      </Typography>
                    </div>
                  </div>
                </div>

                <div>
                  <Typography variant="h6" className="mb-4">Address</Typography>
                  <div className="space-y-2">
                    {companyDetails.registered_office_address && (
                      <div>
                        <Typography variant="small" className="text-blue-gray-600">
                          {companyDetails.registered_office_address.address_line_1}
                          {companyDetails.registered_office_address.address_line_2 && (
                            <>, {companyDetails.registered_office_address.address_line_2}</>
                          )}
                          <br />
                          {companyDetails.registered_office_address.locality}
                          {companyDetails.registered_office_address.region && (
                            <>, {companyDetails.registered_office_address.region}</>
                          )}
                          <br />
                          {companyDetails.registered_office_address.postal_code}
                          <br />
                          {companyDetails.registered_office_address.country}
                        </Typography>
                      </div>
                    )}
                  </div>

                  {companyDetails.sic_codes && companyDetails.sic_codes.length > 0 && (
                    <div className="mt-6">
                      <Typography variant="h6" className="mb-4">SIC Codes</Typography>
                      <div className="flex flex-wrap gap-2">
                        {companyDetails.sic_codes.map((sic, index) => (
                          <Chip
                            key={index}
                            variant="outlined"
                            color="blue"
                            value={sic}
                            className="text-xs"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <Typography variant="small" color="red">
                Failed to load company details
              </Typography>
            )}

            <div className="mt-6 flex justify-end">
              <Button
                variant="outlined"
                onClick={() => {
                  setSelectedCompany(null);
                  setCompanyDetails(null);
                }}
              >
                Close
              </Button>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}