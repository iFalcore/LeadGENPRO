// src/pages/dashboard/home.jsx
import React, { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  IconButton,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
  Tooltip,
  Progress,
  Alert,
  Button,
} from "@material-tailwind/react";
import {
  EllipsisVerticalIcon,
  ArrowUpIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { StatisticsCard } from "@/widgets/cards";
import { StatisticsChart } from "@/widgets/charts";
import {
  statisticsCardsData,
  statisticsChartsData,
  projectsTableData,
  ordersOverviewData,
} from "@/data";
import { useAuth } from "@/context/AuthContext";
import apiService from "@/services/api";

export function Home() {
  const { user } = useAuth();
  const [apiStatus, setApiStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    checkApiStatus();
    loadRecentSearches();
  }, []);

  const checkApiStatus = async () => {
    try {
      await apiService.testApiKey();
      setApiStatus({ status: 'success', message: 'Companies House API is connected' });
    } catch (error) {
      setApiStatus({ status: 'error', message: `API Error: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  const loadRecentSearches = () => {
    // Load from localStorage or API
    const searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    setRecentSearches(searches.slice(0, 5)); // Show last 5 searches
  };

  const welcomeMessage = user?.name ? `Welcome back, ${user.name}!` : 'Welcome to LeadGen Pro!';

  return (
    <div className="mt-12">
      {/* Welcome Section */}
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="xl:col-span-4">
          <Card>
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Typography variant="h4" color="blue-gray" className="mb-2">
                    {welcomeMessage}
                  </Typography>
                  <Typography variant="paragraph" color="blue-gray" className="font-normal">
                    Find and analyze UK companies with ease using our powerful search tools.
                  </Typography>
                </div>
                <div className="flex flex-col items-end">
                  {loading ? (
                    <Typography variant="small" color="blue-gray">
                      Checking API status...
                    </Typography>
                  ) : (
                    <Alert
                      color={apiStatus?.status === 'success' ? 'green' : 'red'}
                      className="py-2 px-4 text-sm"
                    >
                      {apiStatus?.message}
                    </Alert>
                  )}
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        <StatisticsCard
          title="Total Searches Today"
          value="12"
          icon={React.createElement(DocumentTextIcon, {
            className: "w-6 h-6 text-white",
          })}
          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className="text-green-500">+5%</strong>
              &nbsp;than yesterday
            </Typography>
          }
        />
        <StatisticsCard
          title="Companies Found"
          value="2,847"
          icon={React.createElement(BuildingOfficeIcon, {
            className: "w-6 h-6 text-white",
          })}
          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className="text-green-500">+12%</strong>
              &nbsp;than last week
            </Typography>
          }
        />
        <StatisticsCard
          title="Active Leads"
          value="156"
          icon={React.createElement(UserGroupIcon, {
            className: "w-6 h-6 text-white",
          })}
          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className="text-red-500">-2%</strong>
              &nbsp;than yesterday
            </Typography>
          }
        />
        <StatisticsCard
          title="Success Rate"
          value="93%"
          icon={React.createElement(CheckCircleIcon, {
            className: "w-6 h-6 text-white",
          })}
          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className="text-green-500">+1%</strong>
              &nbsp;than last month
            </Typography>
          }
        />
      </div>

      {/* Quick Actions & Recent Searches */}
      <div className="mb-6 grid grid-cols-1 gap-y-12 gap-x-6 md:grid-cols-2 xl:grid-cols-3">
        {/* Quick Actions */}
        <Card className="xl:col-span-2">
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="m-0 p-6"
          >
            <Typography variant="h6" color="blue-gray" className="mb-2">
              Quick Actions
            </Typography>
            <Typography
              variant="small"
              className="flex items-center gap-1 font-normal text-blue-gray-600"
            >
              Get started with these common tasks
            </Typography>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                variant="gradient"
                color="blue"
                className="flex items-center gap-3"
                onClick={() => window.location.href = '/dashboard/companies'}
              >
                <BuildingOfficeIcon className="h-5 w-5" />
                Search Companies
              </Button>
              <Button
                variant="outlined"
                color="blue"
                className="flex items-center gap-3"
              >
                <DocumentTextIcon className="h-5 w-5" />
                Export Results
              </Button>
              <Button
                variant="outlined"
                color="green"
                className="flex items-center gap-3"
              >
                <UserGroupIcon className="h-5 w-5" />
                Manage Leads
              </Button>
              <Button
                variant="outlined"
                color="orange"
                className="flex items-center gap-3"
              >
                <CheckCircleIcon className="h-5 w-5" />
                View Reports
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Recent Searches */}
        <Card>
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="m-0 p-6"
          >
            <Typography variant="h6" color="blue-gray" className="mb-2">
              Recent Searches
            </Typography>
          </CardHeader>
          <CardBody className="pt-0">
            {recentSearches.length > 0 ? (
              <div className="space-y-3">
                {recentSearches.map((search, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <Typography variant="small" color="blue-gray" className="font-semibold">
                        {search.query || 'Advanced Search'}
                      </Typography>
                      <Typography variant="small" color="blue-gray" className="opacity-60">
                        {search.date}
                      </Typography>
                    </div>
                    <Typography variant="small" color="green">
                      {search.results} results
                    </Typography>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Typography variant="small" color="blue-gray" className="opacity-60">
                  No recent searches
                </Typography>
                <Button
                  variant="text"
                  color="blue"
                  size="sm"
                  className="mt-2"
                  onClick={() => window.location.href = '/dashboard/companies'}
                >
                  Start Searching
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      {/* Charts - Use existing data */}
      <div className="mb-6 grid grid-cols-1 gap-y-12 gap-x-6 md:grid-cols-2 xl:grid-cols-3">
        {statisticsChartsData.map((props) => (
          <StatisticsChart
            key={props.title}
            {...props}
            footer={
              <Typography
                variant="small"
                className="flex items-center font-normal text-blue-gray-600"
              >
                <ArrowUpIcon
                  strokeWidth={2}
                  className="h-3 w-3 text-green-500 mr-1"
                />
                <strong className="text-green-500">24%</strong>
                &nbsp;this month
              </Typography>
            }
          />
        ))}
      </div>
    </div>
  );
}