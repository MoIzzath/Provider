// @ts-nocheck
import React, { useState } from "react";
import {
  FileText,
  Calendar,
  MapPin,
  AlertCircle,
  Tag,
  ArrowLeft,
  Download,
  Share2,
  Users,
  MessageSquare,
  FolderOpen,
  Clock,
  X,
  Link,
  Shield,
  Award,
} from "lucide-react";
import { FactSheetSection } from "./FactSheetSection";
import { FieldDisplay } from "./FieldDisplay";

interface ProviderFactSheetProps {
  onBack: () => void;
  providerId: string;
}

interface RelatedRecord {
  id: string;
  name: string;
  type?: string;
  status?: string;
  lifecycle?: string;
  criticality?: string;
  endDate?: Date;
}

// Mock provider data
const providerData = {
  providerId: "PRO-001",
  providerName: "Microsoft Corporation",
  legalName: "Microsoft Corporation",
  tradingName: "Microsoft",
  registrationNumber: "ABN 123 456 789",
  providerType: "Software Vendor",
  country: "United States",
  addressLine1: "One Microsoft Way",
  addressLine2: "",
  city: "Redmond",
  state: "Washington",
  postcode: "98052",
  primaryEmail: "enterprise@microsoft.com",
  primaryPhone: "+1 425 882 8080",
  criticality: "Critical",
  criticalityDescription:
    "Primary software and cloud services provider for enterprise operations. Mission-critical dependency for productivity, email, collaboration, and cloud infrastructure.",
  riskRating: "Low",
  providerQuality: "Excellent",
  qualityRating: "Excellent",
  qualityDescription:
    "Consistently meets or exceeds expectations. Strong technical support and regular feature updates.",
  dataProtectionCompliance: "Fully Compliant",
  operationalResilience: "Excellent",
  slaAdherence: "Excellent",
  vpsScore: "Promoter",
  providerStatus: "Active",
  planDate: new Date("2022-06-15"),
  phaseInDate: new Date("2022-09-01"),
  activeDate: new Date("2023-01-15"),
  phaseOutDate: null,
  endOfLifeDate: null,
  dueDiligenceCompleted: true,
  dueDiligenceDate: new Date("2022-08-20"),
  dueDiligenceBy: "Jane Smith",
  description:
    "Global technology leader providing enterprise software, cloud services, and productivity solutions. Primary vendor for Microsoft 365, Azure cloud platform, and enterprise licenses.",
  alias: "MSFT",
};

// Mock related records
const relatedApplications: RelatedRecord[] = [
  {
    id: "APP-001",
    name: "Microsoft 365",
    lifecycle: "Active",
    criticality: "Critical",
  },
  {
    id: "APP-002",
    name: "Azure Portal",
    lifecycle: "Active",
    criticality: "High",
  },
  {
    id: "APP-003",
    name: "Dynamics 365",
    lifecycle: "Active",
    criticality: "Medium",
  },
];

const relatedITComponents: RelatedRecord[] = [
  {
    id: "ITC-001",
    name: "Azure Cloud Platform",
    type: "Cloud Infrastructure",
    lifecycle: "Active",
  },
  {
    id: "ITC-002",
    name: "Office 365 Portal",
    type: "Application",
    lifecycle: "Active",
  },
  {
    id: "ITC-003",
    name: "SharePoint Online",
    type: "Application",
    lifecycle: "Active",
  },
  {
    id: "ITC-004",
    name: "Exchange Server",
    type: "Email Service",
    lifecycle: "Active",
  },
];

const relatedContracts: RelatedRecord[] = [
  {
    id: "CON-001",
    name: "Microsoft 365 Enterprise Agreement",
    status: "Active",
    endDate: new Date("2026-01-14"),
  },
  {
    id: "CON-002",
    name: "Azure Cloud Services",
    status: "Active",
    endDate: new Date("2025-06-30"),
  },
  {
    id: "CON-003",
    name: "Dynamics 365 Subscription",
    status: "Active",
    endDate: new Date("2024-12-31"),
  },
];

export function ProviderFactSheet({
  onBack,
  providerId,
}: ProviderFactSheetProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "overview",
    "location",
    "criticality",
    "quality",
    "lifecycle",
    "diligence",
    "related",
  ]);
  const [activeTab, setActiveTab] = useState("factsheet");

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "—";
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      Active: "bg-green-600 text-white",
      Inactive: "bg-gray-600 text-white",
      Prospective: "bg-blue-600 text-white",
      Blacklisted: "bg-red-600 text-white",
    };
    return colors[status] || "bg-gray-600 text-white";
  };

  const getCriticalityColor = (criticality: string) => {
    const colors: Record<string, string> = {
      Critical: "bg-red-600 text-white",
      High: "bg-orange-600 text-white",
      Medium: "bg-yellow-600 text-white",
      Low: "bg-green-600 text-white",
    };
    return colors[criticality] || "bg-gray-600 text-white";
  };

  const isCritical =
    providerData.criticality === "Critical" ||
    providerData.criticality === "High";

  // Provider tags
  const tags = [
    {
      label: providerData.providerStatus,
      color: getStatusColor(providerData.providerStatus),
      removable: false,
    },
    {
      label: providerData.providerType,
      color: "bg-purple-600 text-white",
      removable: true,
    },
    {
      label: providerData.criticality,
      color: getCriticalityColor(providerData.criticality),
      removable: true,
    },
    { label: "Technology", color: "bg-blue-600 text-white", removable: true },
    { label: "Global", color: "bg-teal-600 text-white", removable: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <span className="text-sm text-gray-500">Provider Management</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Header Section */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
          <div className="px-6 py-6">
            {/* Title and Actions */}
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-gray-900">{providerData.providerName}</h1>
              <div className="flex items-center gap-2">
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 border border-gray-300 text-sm">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 border border-gray-300 text-sm">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${tag.color}`}
                >
                  {tag.label}
                  {tag.removable && (
                    <button className="hover:bg-white/20 rounded-full p-0.5">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
              <button className="text-sm text-blue-600 hover:text-blue-700">
                Edit tags
              </button>
            </div>

            {/* Tabs */}
            <nav className="flex gap-6 border-b border-gray-200 -mb-6">
              <button
                onClick={() => setActiveTab("factsheet")}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === "factsheet"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span className="text-sm">Fact Sheet</span>
              </button>
              <button
                onClick={() => setActiveTab("people")}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === "people"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="text-sm">People</span>
              </button>
              <button
                onClick={() => setActiveTab("collaboration")}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === "collaboration"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span className="text-sm">Collaboration</span>
              </button>
              <button
                onClick={() => setActiveTab("documents")}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === "documents"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                <span className="text-sm">Documents</span>
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                  activeTab === "history"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <Clock className="w-4 h-4" />
                <span className="text-sm">History</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Fact Sheet Content */}
        {activeTab === "factsheet" && (
          <>
            {/* Provider Name Header */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6 px-6 py-6">
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-2">PROVIDER NAME</div>
                <h2 className="text-gray-900">{providerData.providerName}</h2>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {providerData.providerType}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {providerData.city}, {providerData.country}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Status</span>
                    <select className="border border-gray-300 rounded px-3 py-1 text-gray-700 bg-white">
                      <option>{providerData.providerStatus}</option>
                      <option>Inactive</option>
                      <option>Prospective</option>
                      <option>Blacklisted</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Sections */}
            <div className="space-y-4">
              {/* Provider Overview */}
              <FactSheetSection
                title="Provider Overview"
                icon={FileText}
                expanded={expandedSections.includes("overview")}
                onToggle={() => toggleSection("overview")}
                description="Key provider identifiers and core legal details"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Provider ID"
                    value={providerData.providerId}
                  />
                  <FieldDisplay label="Alias" value={providerData.alias} />
                  <FieldDisplay
                    label="Provider Name"
                    value={providerData.providerName}
                  />
                  <FieldDisplay
                    label="Legal Name"
                    value={providerData.legalName}
                  />
                  <FieldDisplay
                    label="Trading Name"
                    value={providerData.tradingName}
                  />
                  <FieldDisplay
                    label="Registration Number"
                    value={providerData.registrationNumber}
                  />
                  <FieldDisplay
                    label="Provider Type"
                    value={providerData.providerType}
                    badge
                  />
                  <div></div>
                  <FieldDisplay
                    label="Description"
                    value={providerData.description}
                    fullWidth
                    multiline
                  />
                </div>
              </FactSheetSection>

              {/* Location & Contact Details */}
              <FactSheetSection
                title="Location & Contact Details"
                icon={MapPin}
                expanded={expandedSections.includes("location")}
                onToggle={() => toggleSection("location")}
                description="Primary address and contact information"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay label="Country" value={providerData.country} />
                  <FieldDisplay label="City" value={providerData.city} />
                  <FieldDisplay
                    label="Address Line 1"
                    value={providerData.addressLine1}
                  />
                  <FieldDisplay
                    label="Address Line 2"
                    value={providerData.addressLine2 || "—"}
                  />
                  <FieldDisplay
                    label="State / Region"
                    value={providerData.state}
                  />
                  <FieldDisplay
                    label="Postcode"
                    value={providerData.postcode}
                  />
                  <FieldDisplay
                    label="Primary Email"
                    value={providerData.primaryEmail}
                  />
                  <FieldDisplay
                    label="Primary Phone"
                    value={providerData.primaryPhone}
                  />
                </div>
              </FactSheetSection>

              {/* Criticality & Risk */}
              <FactSheetSection
                title="Criticality & Risk"
                icon={AlertCircle}
                expanded={expandedSections.includes("criticality")}
                onToggle={() => toggleSection("criticality")}
                warning={isCritical}
                description="Business and sourcing risk visibility"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Criticality"
                    value={providerData.criticality}
                    badge
                  />
                  <FieldDisplay
                    label="Risk Rating"
                    value={providerData.riskRating}
                    badge
                  />
                  <FieldDisplay
                    label="Criticality Description"
                    value={providerData.criticalityDescription}
                    fullWidth
                    multiline
                  />
                  {isCritical && (
                    <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-amber-900">
                            Critical Provider
                          </div>
                          <p className="text-sm text-amber-700 mt-1">
                            This provider is critical to business operations.
                            Ensure continuity planning and regular risk
                            assessments are in place.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </FactSheetSection>

              {/* Quality, Compliance & Performance */}
              <FactSheetSection
                title="Quality, Compliance & Performance"
                icon={Award}
                expanded={expandedSections.includes("quality")}
                onToggle={() => toggleSection("quality")}
                description="Operational and assurance view of the provider"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Provider Quality"
                    value={providerData.providerQuality}
                    badge
                  />
                  <FieldDisplay
                    label="Quality Rating"
                    value={providerData.qualityRating}
                    badge
                  />
                  <FieldDisplay
                    label="Quality Description"
                    value={providerData.qualityDescription}
                    fullWidth
                    multiline
                  />
                  <FieldDisplay
                    label="Data Protection Compliance"
                    value={providerData.dataProtectionCompliance}
                    badge
                  />
                  <FieldDisplay
                    label="Operational Resilience"
                    value={providerData.operationalResilience}
                    badge
                  />
                  <FieldDisplay
                    label="SLA Adherence"
                    value={providerData.slaAdherence}
                    badge
                  />
                  <FieldDisplay
                    label="VPS Score"
                    value={providerData.vpsScore}
                    badge
                  />
                </div>
              </FactSheetSection>

              {/* Lifecycle & Status */}
              <FactSheetSection
                title="Lifecycle & Status"
                icon={Calendar}
                expanded={expandedSections.includes("lifecycle")}
                onToggle={() => toggleSection("lifecycle")}
                description="Provider lifecycle and relationship status"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Provider Status"
                    value={providerData.providerStatus}
                    badge
                  />
                  <div></div>
                  <FieldDisplay
                    label="Plan Date"
                    value={formatDate(providerData.planDate)}
                  />
                  <FieldDisplay
                    label="Phase In Date"
                    value={formatDate(providerData.phaseInDate)}
                  />
                  <FieldDisplay
                    label="Active Date"
                    value={formatDate(providerData.activeDate)}
                  />
                  <FieldDisplay
                    label="Phase Out Date"
                    value={formatDate(providerData.phaseOutDate)}
                  />
                  <FieldDisplay
                    label="End of Life Date"
                    value={formatDate(providerData.endOfLifeDate)}
                  />
                </div>
              </FactSheetSection>

              {/* Due Diligence */}
              <FactSheetSection
                title="Due Diligence"
                icon={Shield}
                expanded={expandedSections.includes("diligence")}
                onToggle={() => toggleSection("diligence")}
                description="Governance and assurance tracking"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FieldDisplay
                    label="Due Diligence Completed"
                    value={providerData.dueDiligenceCompleted ? "Yes" : "No"}
                    badge
                  />
                  <FieldDisplay
                    label="Due Diligence Date"
                    value={formatDate(providerData.dueDiligenceDate)}
                  />
                  <FieldDisplay
                    label="Due Diligence By"
                    value={providerData.dueDiligenceBy}
                  />
                </div>
              </FactSheetSection>

              {/* Related Records */}
              <FactSheetSection
                title="Related Records"
                icon={Link}
                expanded={expandedSections.includes("related")}
                onToggle={() => toggleSection("related")}
                description="Contextual relationships"
              >
                <div className="space-y-6">
                  {/* Applications Provided */}
                  <div>
                    <h3 className="text-gray-900 mb-3">
                      Applications Provided
                    </h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Application Name
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Lifecycle
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Criticality
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {relatedApplications.map((app) => (
                            <tr
                              key={app.id}
                              className="hover:bg-gray-50 cursor-pointer transition-colors"
                            >
                              <td className="px-4 py-3 text-sm text-gray-900">
                                {app.name}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                  {app.lifecycle}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span
                                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                                    app.criticality === "Critical"
                                      ? "bg-red-100 text-red-700"
                                      : app.criticality === "High"
                                      ? "bg-orange-100 text-orange-700"
                                      : app.criticality === "Medium"
                                      ? "bg-yellow-100 text-yellow-700"
                                      : "bg-green-100 text-green-700"
                                  }`}
                                >
                                  {app.criticality}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* IT Components Provided */}
                  <div>
                    <h3 className="text-gray-900 mb-3">
                      IT Components Provided
                    </h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Component Name
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Type
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Lifecycle
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {relatedITComponents.map((component) => (
                            <tr
                              key={component.id}
                              className="hover:bg-gray-50 cursor-pointer transition-colors"
                            >
                              <td className="px-4 py-3 text-sm text-gray-900">
                                {component.name}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">
                                {component.type}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                  {component.lifecycle}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Related Contracts */}
                  <div>
                    <h3 className="text-gray-900 mb-3">Related Contracts</h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Contract ID
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Name
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              Status
                            </th>
                            <th className="text-left px-4 py-3 text-sm text-gray-600">
                              End Date
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {relatedContracts.map((contract) => (
                            <tr
                              key={contract.id}
                              className="hover:bg-gray-50 cursor-pointer transition-colors"
                            >
                              <td className="px-4 py-3 text-sm text-gray-900">
                                {contract.id}
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-900">
                                {contract.name}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                                  {contract.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">
                                {formatDate(contract.endDate || null)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </FactSheetSection>
            </div>
          </>
        )}

        {/* Other Tabs Content */}
        {activeTab === "people" && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>People tab content</p>
            </div>
          </div>
        )}

        {activeTab === "collaboration" && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Collaboration tab content</p>
            </div>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <FolderOpen className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>Documents tab content</p>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className="text-center text-gray-500">
              <Clock className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>History tab content</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
