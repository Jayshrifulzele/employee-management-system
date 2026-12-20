import React, { useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { API_URL } from "../config";

const COLORS = ["#1E3A8A", "#2563EB", "#0D9488", "#64748B", "#60A5FA", "#334155"];

function SectionHeading({ icon, title, subtitle }) {
  return (
    <div className="d-flex align-items-center gap-3">
      <div className="bg-primary-subtle text-primary rounded-3 px-2 py-1 fs-5">
        <i className={`bi ${icon}`}></i>
      </div>
      <div>
        <h5 className="fw-bold text-dark mb-1">{title}</h5>
        <p className="text-secondary small mb-0">{subtitle}</p>
      </div>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center py-5 text-secondary">
      <i className={`bi ${icon} fs-1 opacity-50 mb-2`}></i>
      {text}
    </div>
  );
}

function DashboardPage() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalSalary: 0,
    averageSalary: 0,
    totalDepartments: 0
  });

  const [loading, setLoading] = useState(true);
  const [cityStats, setCityStats] = useState([]);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [recentEmployees, setRecentEmployees] = useState([]);

  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        };

        const response = await fetch(
          `${API_URL}/employees/stats`,
          { headers }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch dashboard statistics");
        }

        const data = await response.json();

        setDepartmentStats(data.departmentStats || []);
        setCityStats(data.cityStats || []);
        setStats(data);

        const recentResponse = await fetch(
          `${API_URL}/employees/recent`,
          { headers }
        );

        if (!recentResponse.ok) {
          throw new Error("Failed to fetch recent employees");
        }

        const recentData = await recentResponse.json();
        setRecentEmployees(recentData);
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const summaryCards = [
    {
      title: t("totalEmployees"),
      value: stats.totalEmployees ?? 0,
      icon: "bi-people-fill",
      description: t("registeredEmployees")
    },
    {
      title: t("totalSalary"),
      value: `₹${(stats.totalSalary ?? 0).toLocaleString("en-IN")}`,
      icon: "bi-wallet2",
      description: t("monthlySalary")
    },
    {
      title: t("averageSalary"),
      value: `₹${Math.round(stats.averageSalary ?? 0).toLocaleString("en-IN")}`,
      icon: "bi-graph-up-arrow",
      description: t("averageMonthlySalary")
    },
    {
      title: t("totalDepartments"),
      value: stats.totalDepartments ?? 0,
      icon: "bi-building",
      description: t("activeDepartments")
    }
  ];

  return (
    <div className="container-fluid bg-light min-vh-100 p-3 p-md-4">

      <div className="border-bottom pb-3 mb-4">
        <h2 className="fw-bold text-dark mb-1">{t("dashboardTitle")}</h2>
        <p className="text-secondary mb-0">{t("dashboardWelcome")}</p>
      </div>

      <div className="row g-4">
        {summaryCards.map((card, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>
            <div
              className="card h-100 border shadow-sm rounded-3 p-3"
            >
              <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                <span className="text-secondary fw-medium">{card.title}</span>
                <div className="bg-primary-subtle text-primary rounded-3 px-2 py-1 fs-5">
                  <i className={`bi ${card.icon}`}></i>
                </div>
              </div>
              <h3 className="fw-bold mb-1 text-break">{card.value}</h3>
              <small className="text-secondary">{card.description}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mt-1">
        <div className="col-12 col-lg-6">
          <div className="card h-100 border shadow-sm rounded-3 p-3 p-md-4">
            <SectionHeading
              icon="bi-pie-chart-fill"
              title={t("employeesByDepartment")}
              subtitle={t("departmentDistribution")}
            />

            <div className="mt-3 w-100">
              {departmentStats.length > 0 ? (
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={departmentStats}
                      dataKey="count"
                      nameKey="_id"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      innerRadius={60}
                      paddingAngle={2}
                      cornerRadius={3}
                      stroke="none"
                      label
                    >
                      {departmentStats.map((entry, index) => (
                        <Cell
                          key={entry._id ?? index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <EmptyState icon="bi-pie-chart" text={t("noDepartmentData")} />
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="card h-100 border shadow-sm rounded-3 p-3 p-md-4">
            <SectionHeading
              icon="bi-bar-chart-fill"
              title={t("employeesByCity")}
              subtitle={t("cityDistribution")}
            />

            <div className="mt-3 w-100">
              {cityStats.length > 0 ? (
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart
                    data={cityStats}
                    margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#E2E8F0"
                    />
                    <XAxis
                      dataKey="_id"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748B", fontSize: 12 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748B", fontSize: 12 }}
                    />
                    <Tooltip
                     
                      cursor={{ fill: "#F1F5F9" }}
                    />
                    <Legend iconType="circle" />
                    <Bar
                      dataKey="count"
                      name={t("employees", "Employees")}
                      fill="#2563EB"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={38}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyState icon="bi-bar-chart" text={t("noCityData")} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card border shadow-sm rounded-3 mt-4 p-3 p-md-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <SectionHeading
            icon="bi-person-plus-fill"
            title={t("recentEmployees")}
            subtitle={t("latestFiveEmployees")}
          />
          <button type="button" className="btn btn-primary btn-sm px-3" onClick={() => navigate("/")}>
            {t("viewAllEmployees")} <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover text-nowrap mb-0">
            <thead className="table-light">
              <tr>
                <th>{t("employeeName")}</th>
                <th>{t("department")}</th>
                <th>{t("city")}</th>
                <th>{t("joiningDate")}</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.length > 0 ? (
                recentEmployees.map((employee, index) => (
                  <tr key={employee._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div
                          className="badge rounded-pill bg-primary-subtle text-primary-emphasis p-2"
                        >
                          {employee.name?.trim().charAt(0).toUpperCase() || "?"}
                        </div>
                        <span className="fw-semibold">{employee.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border fw-medium">{employee.department || "-"}</span>
                    </td>
                    <td>
                      <i className="bi bi-geo-alt text-secondary me-1"></i>
                      {employee.city || "-"}
                    </td>
                    <td className="text-secondary">
                      <i className="bi bi-calendar3 me-2"></i>
                      {employee.createdAt
                        ? new Date(employee.createdAt).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-secondary py-5">
                    <i className="bi bi-inbox fs-1 d-block opacity-50 mb-2"></i>
                    {t("noRecentEmployees", "No recent employees found")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;