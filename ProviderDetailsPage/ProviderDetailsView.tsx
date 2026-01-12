import * as React from "react";
import "./css/ProviderDetailsPage.css";

import { ICurrentValues } from "./types";
import {
  DocumentIcon,
  CalendarIcon,
  DollarIcon,
  WarningIcon,
  TagIcon,
  PeopleIcon,
  CollaborationIcon,
  FolderIcon,
  ClockIcon,
  LinkIcon,
} from "./icons";

export type FieldValue = string | number | boolean | Date | null | undefined;

export interface IProviderDetailsProps {
  providerId?: string;
  providerName?: string;
  alias?: string;
  legalName?: string;
  tradingName?: string;
  registrationNumber?: string;
  providerType?: string;
  country?: string;
  city?: string;
  addressLine1?: string;
  addressLine2?: string;
  state?: string;
  postcode?: string;
  primaryEmail?: string;
  primaryPhone?: string;
  criticality?: string;
  criticalityDescription?: string;
  riskRating?: string;
  providerQuality?: string;
  qualityRating?: string;
  qualityDescription?: string;
  dataProtectionCompliance?: string;
  operationalResilience?: string;
  slaAdherence?: string;
  vpsScore?: string;
  providerStatus?: string;
  planDate?: Date;
  phaseInDate?: Date;
  activeDate?: Date;
  phaseOutDate?: Date | null;
  endOfLifeDate?: Date | null;
  dueDiligenceCompleted?: boolean;
  dueDiligenceDate?: Date | null;
  dueDiligenceBy?: string;
  description?: string;
  onFieldChange?: (name: keyof ICurrentValues, value: FieldValue) => void;
}

interface IContractDetailsState {
  activeTabIndex: number;
  expanded: {
    overview: boolean;
    location: boolean;
    term: boolean;
    commercial: boolean;
    relationships: boolean;
    renewal: boolean;
    classification: boolean;
  };
  itComponents: {
    id: string;
    name: string;
    componentId: string;
    type: string;
    status: string;
    isEditing?: boolean;
  }[];
  providers: {
    id: string;
    name: string;
    providerId: string;
    type: string;
    description: string;
    isEditing?: boolean;
  }[];
  relatedApplications: {
    id: string;
    name: string;
    lifecycle?: string;
    criticality?: string;
  }[];
  relatedContracts: {
    id: string;
    name: string;
    status?: string;
    endDate?: Date | null;
    isEditing?: boolean;
  }[];
  newItComponent?: {
    name: string;
    componentId: string;
    type: string;
    status: string;
  };
  newProvider?: {
    name: string;
    providerId: string;
    type: string;
    description: string;
  };
  availableTags: string[];
  selectedTags: string[];
  tagPickerOpen: boolean;
  tagFilter?: string;
}

export class ContractDetailsView extends React.Component<
  IProviderDetailsProps,
  IContractDetailsState
> {
  state: IContractDetailsState = {
    activeTabIndex: 0,
    expanded: {
      overview: true,
      location: true,
      term: false,
      commercial: false,
      relationships: false,
      renewal: false,
      classification: false,
    },
    itComponents: [
      {
        id: "1",
        name: "Office 365 Portal",
        componentId: "ITC-002",
        type: "Application",
        status: "Active",
      },
      {
        id: "2",
        name: "SharePoint Online",
        componentId: "ITC-003",
        type: "Application",
        status: "Active",
      },
    ],
    providers: [
      {
        id: "1",
        name: "Microsoft Corporation",
        providerId: "PRO-001",
        type: "Technology Vendor",
        description: "Primary software provider",
      },
    ],
    relatedApplications: [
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
    ],
    relatedContracts: [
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
    ],
    availableTags: [
      "Software",
      "Cybersecurity",
      "Storage",
      "Audio-Visual",
      "Network",
    ],
    selectedTags: ["Software"],
    tagPickerOpen: false,
    tagFilter: "",
  };

  toggleSection = (id: keyof IContractDetailsState["expanded"]) => {
    this.setState((prev) => ({
      expanded: { ...prev.expanded, [id]: !prev.expanded[id] },
    }));
  };

  handleAccordionKey = (
    e: React.KeyboardEvent,
    id: keyof IContractDetailsState["expanded"]
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.toggleSection(id);
    }
  };

  handleChange = (name: keyof ICurrentValues, value: FieldValue) => {
    if (this.props.onFieldChange) {
      this.props.onFieldChange(name, value);
    }
  };

  // IT Components CRUD
  addItComponent = () => {
    const newItem = this.state.newItComponent;
    if (newItem?.name && newItem?.componentId) {
      const item = {
        id: Date.now().toString(),
        name: newItem.name,
        componentId: newItem.componentId,
        type: newItem.type,
        status: newItem.status,
      };
      this.setState((prev) => ({
        itComponents: [...prev.itComponents, item],
        newItComponent: { name: "", componentId: "", type: "", status: "" },
      }));
    }
  };

  updateItComponent = (id: string, field: string, value: string) => {
    this.setState((prev) => ({
      itComponents: prev.itComponents.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  deleteItComponent = (id: string) => {
    this.setState((prev) => ({
      itComponents: prev.itComponents.filter((item) => item.id !== id),
    }));
  };

  // Providers CRUD
  addProvider = () => {
    const newItem = this.state.newProvider;
    if (newItem?.name && newItem?.providerId) {
      const item = {
        id: Date.now().toString(),
        name: newItem.name,
        providerId: newItem.providerId,
        type: newItem.type,
        description: newItem.description,
      };
      this.setState((prev) => ({
        providers: [...prev.providers, item],
        newProvider: { name: "", providerId: "", type: "", description: "" },
      }));
    }
  };

  updateProvider = (id: string, field: string, value: string) => {
    this.setState((prev) => ({
      providers: prev.providers.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  deleteProvider = (id: string) => {
    this.setState((prev) => ({
      providers: prev.providers.filter((item) => item.id !== id),
    }));
  };

  // Related Contracts CRUD
  addRelatedContract = () => {
    const newItem = {
      id: Date.now().toString(),
      name: "",
      status: "",
      endDate: null as Date | null,
      isEditing: true,
    };
    this.setState((prev) => ({
      relatedContracts: [...prev.relatedContracts, newItem],
    }));
  };

  updateRelatedContract = (
    id: string,
    field: "name" | "status" | "endDate",
    value: string | Date | null
  ) => {
    this.setState((prev) => ({
      relatedContracts: prev.relatedContracts.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  deleteRelatedContract = (id: string) => {
    this.setState((prev) => ({
      relatedContracts: prev.relatedContracts.filter((item) => item.id !== id),
    }));
  };

  // Tag picker handlers
  toggleTagPicker = () => {
    this.setState((prev) => ({ tagPickerOpen: !prev.tagPickerOpen }));
  };

  setTagFilter = (value: string) => {
    this.setState({ tagFilter: value });
  };

  toggleTag = (tag: string) => {
    this.setState((prev) => {
      const selected = prev.selectedTags.includes(tag)
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag];
      return { selectedTags: selected };
    });
  };

  removeTag = (tag: string) => {
    this.setState((prev) => ({
      selectedTags: prev.selectedTags.filter((t) => t !== tag),
    }));
  };

  // Tag styling helper returns inline style for named tags to match the design
  getTagStyle = (tag?: string) => {
    const palette: Record<string, { bg: string; color: string }> = {
      Software: { bg: "#2563eb", color: "#fff" },
      Cybersecurity: { bg: "#ef4444", color: "#fff" },
      Storage: { bg: "#7c3aed", color: "#fff" },
      "Audio-Visual": { bg: "#f59e0b", color: "#fff" },
      Network: { bg: "#10b981", color: "#fff" },
      SaaS: { bg: "#7c3aed", color: "#fff" },
      Microsoft: { bg: "#2563eb", color: "#fff" },
      "IT Services": { bg: "#06b6d4", color: "#fff" },
    };
    if (!tag) return {};
    const p = palette[tag];
    return p
      ? { background: p.bg, color: p.color }
      : { background: "#eef2ff", color: "#3b82f6" };
  };

  renderDateInput(
    label: string,
    name: keyof ICurrentValues,
    value?: Date | null
  ) {
    const dateStr = value ? value.toISOString().slice(0, 10) : "";
    return (
      <input
        type="date"
        className="meta-value date"
        aria-label={label}
        value={dateStr}
        onChange={(e) =>
          this.handleChange(
            name,
            e.target.value ? new Date(e.target.value) : undefined
          )
        }
      />
    );
  }

  renderCurrencyInput(
    label: string,
    name: keyof ICurrentValues,
    value?: number | null
  ) {
    return (
      <input
        type="number"
        className="meta-value"
        aria-label={label}
        value={value ?? ""}
        onChange={(e) =>
          this.handleChange(
            name,
            e.target.value === "" ? null : Number(e.target.value)
          )
        }
      />
    );
  }

  public render(): React.ReactNode {
    const {
      providerId,
      providerName,
      alias,
      legalName,
      tradingName,
      registrationNumber,
      providerType,
      country,
      city,
      addressLine1,
      addressLine2,
      state,
      postcode,
      primaryEmail,
      primaryPhone,
      criticality,
      criticalityDescription,
      riskRating,
      providerQuality,
      qualityRating,
      qualityDescription,
      dataProtectionCompliance,
      operationalResilience,
      slaAdherence,
      vpsScore,
      providerStatus,
      planDate,
      phaseInDate,
      activeDate,
      phaseOutDate,
      endOfLifeDate,
      dueDiligenceCompleted,
      dueDiligenceDate,
      dueDiligenceBy,
      description,
    } = this.props;

    return (
      <div className="contract-page">
        {/* Header: title + tags + actions */}
        <div className="cd-header">
          <div className="cd-header-left">
            <div className="header-top-row">
              <div className="contract-title" role="heading" aria-level={1}>
                <div className="contract-name">
                  {providerName ?? "Provider Name (sample)"}
                </div>
              </div>
            </div>

            <div className="header-bottom-row">
              <div className="header-tags-left">
                <div className="tag-chips" aria-live="polite">
                  {this.state.selectedTags
                    .filter((t) => t && t.toLowerCase() !== "val")
                    .map((t) => (
                      <span
                        key={t}
                        className="tag tag-chip"
                        style={this.getTagStyle(t)}
                      >
                        <span className="tag-text">{t}</span>
                        <button
                          className="tag-close"
                          onClick={() => this.removeTag(t)}
                          aria-label={`Remove ${t}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}

                  {providerType && providerType.toLowerCase() !== "val" ? (
                    <span
                      className="tag tag-pill product-category"
                      style={this.getTagStyle(providerType)}
                    >
                      {providerType}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="header-tags-actions">
                <button
                  className="link-edit"
                  onClick={this.toggleTagPicker}
                  aria-haspopup="dialog"
                  aria-expanded={this.state.tagPickerOpen}
                >
                  Edit tags
                </button>

                {this.state.tagPickerOpen && (
                  <div
                    className="tag-picker"
                    role="dialog"
                    aria-label="Select tags"
                  >
                    <input
                      className="tag-filter"
                      placeholder="Search tags..."
                      value={this.state.tagFilter}
                      onChange={(e) => this.setTagFilter(e.target.value)}
                    />
                    <div className="tag-list">
                      {this.state.availableTags
                        .filter((x) =>
                          x
                            .toLowerCase()
                            .includes(
                              (this.state.tagFilter ?? "").toLowerCase()
                            )
                        )
                        .map((t) => (
                          <label key={t} className="tag-item">
                            <input
                              type="checkbox"
                              checked={this.state.selectedTags.includes(t)}
                              onChange={() => this.toggleTag(t)}
                            />
                            <span
                              className="tag tag-pill"
                              style={{ marginLeft: 8, ...this.getTagStyle(t) }}
                            >
                              {t}
                            </span>
                          </label>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="cd-header-right">
            <div className="header-status">
              <span
                className={`tag ${
                  providerStatus === "Active" ? "tag-active" : "tag-pill"
                }`}
              >
                {providerStatus ?? "(Not set)"}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs (accessible) */}
        <div className="cd-tabs" role="tablist" aria-label="Provider page tabs">
          {[
            { label: "Fact Sheet", icon: DocumentIcon },
            { label: "People", icon: PeopleIcon },
            { label: "Collaboration", icon: CollaborationIcon },
            { label: "Documents", icon: FolderIcon },
            { label: "History", icon: ClockIcon },
          ].map((tab, i) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.label}
                role="tab"
                aria-selected={this.state.activeTabIndex === i}
                tabIndex={this.state.activeTabIndex === i ? 0 : -1}
                className={`tab ${
                  this.state.activeTabIndex === i ? "active" : ""
                }`}
                onClick={() => this.setState({ activeTabIndex: i })}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight")
                    this.setState({
                      activeTabIndex: Math.min(
                        this.state.activeTabIndex + 1,
                        4
                      ),
                    });
                  if (e.key === "ArrowLeft")
                    this.setState({
                      activeTabIndex: Math.max(
                        this.state.activeTabIndex - 1,
                        0
                      ),
                    });
                }}
              >
                <IconComponent className="tab-icon" />
                <span className="tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {this.state.activeTabIndex === 0 && (
          <React.Fragment>
            {/* Fact Sheet as accordion sections */}
            <div className="accordion-list">
              {/** Provider Overview **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.overview ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-overview"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.overview}
                  aria-controls="accordion-overview-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("overview")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "overview")}
                >
                  <div className="accordion-icon section-icon-blue">
                    <DocumentIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">Provider Overview</div>
                    <div className="accordion-subtitle">
                      Key provider identifiers and core legal details
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.overview ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-overview-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-overview"
                  aria-hidden={!this.state.expanded.overview}
                  style={{
                    maxHeight: this.state.expanded.overview ? "800px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Provider ID</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={providerId ?? ""}
                          onChange={(e) =>
                            this.handleChange("providerId", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Alias</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={alias ?? ""}
                          onChange={(e) =>
                            this.handleChange("alias", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Provider Name</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={providerName ?? ""}
                          onChange={(e) =>
                            this.handleChange("providerName", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Legal Name</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={legalName ?? ""}
                          onChange={(e) =>
                            this.handleChange("legalName", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Trading Name</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={tradingName ?? ""}
                          onChange={(e) =>
                            this.handleChange("tradingName", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Registration Number</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={registrationNumber ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "registrationNumber",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Provider Type</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={providerType ?? ""}
                          onChange={(e) =>
                            this.handleChange("providerType", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Description</div>
                      <div className="field-control">
                        <textarea
                          className="meta-value"
                          value={description ?? ""}
                          onChange={(e) =>
                            this.handleChange("description", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/** Location & Contact Details **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.location ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-location"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.location}
                  aria-controls="accordion-location-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("location")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "location")}
                >
                  <div className="accordion-icon section-icon-green">
                    <TagIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">
                      Location &amp; Contact Details
                    </div>
                    <div className="accordion-subtitle">
                      Primary address and contact information
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.location ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-location-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-location"
                  aria-hidden={!this.state.expanded.location}
                  style={{
                    maxHeight: this.state.expanded.location ? "600px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Country</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={country ?? ""}
                          onChange={(e) =>
                            this.handleChange("country", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">City</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={city ?? ""}
                          onChange={(e) =>
                            this.handleChange("city", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Address Line 1</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={addressLine1 ?? ""}
                          onChange={(e) =>
                            this.handleChange("addressLine1", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Address Line 2</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={addressLine2 ?? ""}
                          onChange={(e) =>
                            this.handleChange("addressLine2", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">State / Region</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={state ?? ""}
                          onChange={(e) =>
                            this.handleChange("state", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Postcode</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={postcode ?? ""}
                          onChange={(e) =>
                            this.handleChange("postcode", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Primary Email</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={primaryEmail ?? ""}
                          onChange={(e) =>
                            this.handleChange("primaryEmail", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Primary Phone</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={primaryPhone ?? ""}
                          onChange={(e) =>
                            this.handleChange("primaryPhone", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/** Lifecycle & Status **/}

              {/** Quality, Compliance & Performance **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.commercial ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-commercial"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.commercial}
                  aria-controls="accordion-commercial-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("commercial")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "commercial")}
                >
                  <div className="accordion-icon section-icon-cyan">
                    <DollarIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">
                      Quality, Compliance &amp; Performance
                    </div>
                    <div className="accordion-subtitle">
                      Operational and assurance view of the provider
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.commercial ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-commercial-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-commercial"
                  aria-hidden={!this.state.expanded.commercial}
                  style={{
                    maxHeight: this.state.expanded.commercial ? "600px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Provider Quality</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={providerQuality ?? ""}
                          onChange={(e) =>
                            this.handleChange("providerQuality", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Quality Rating</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={qualityRating ?? ""}
                          onChange={(e) =>
                            this.handleChange("qualityRating", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Quality Description</div>
                      <div className="field-control">
                        <textarea
                          className="meta-value"
                          value={qualityDescription ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "qualityDescription",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">
                        Data Protection Compliance
                      </div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={dataProtectionCompliance ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "dataProtectionCompliance",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Operational Resilience</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={operationalResilience ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "operationalResilience",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">SLA Adherence</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={slaAdherence ?? ""}
                          onChange={(e) =>
                            this.handleChange("slaAdherence", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">VPS Score</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={vpsScore ?? ""}
                          onChange={(e) =>
                            this.handleChange("vpsScore", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/** Relationships **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.relationships ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-relationships"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.relationships}
                  aria-controls="accordion-relationships-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("relationships")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "relationships")}
                >
                  <div className="accordion-icon section-icon-cyan">
                    <LinkIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">Relationships</div>
                    <div className="accordion-subtitle">
                      Linked IT components and contracts
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.relationships ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>

                <div
                  id="accordion-relationships-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-relationships"
                  aria-hidden={!this.state.expanded.relationships}
                  style={{
                    maxHeight: this.state.expanded.relationships
                      ? "800px"
                      : "0px",
                  }}
                >
                  <div className="sub-section">
                    <div className="sub-section-header">
                      <div className="sub-section-title">IT Components</div>
                      <div className="sub-section-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() =>
                            this.setState((prev) => ({
                              itComponents: [
                                ...prev.itComponents,
                                {
                                  id: Date.now().toString(),
                                  name: "",
                                  componentId: "",
                                  type: "",
                                  status: "",
                                  isEditing: true,
                                },
                              ],
                            }))
                          }
                        >
                          + Add Component
                        </button>
                      </div>
                    </div>
                    <div className="sub-section-meta">
                      {this.state.itComponents.length} items
                    </div>
                    <table className="subgrid">
                      <thead>
                        <tr>
                          <th>Component</th>
                          <th>ID</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {this.state.itComponents.map((item) => (
                          <tr key={item.id}>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.name}
                                  onChange={(e) =>
                                    this.updateItComponent(
                                      item.id,
                                      "name",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              ) : (
                                item.name
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.componentId}
                                  onChange={(e) =>
                                    this.updateItComponent(
                                      item.id,
                                      "componentId",
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                item.componentId
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.type}
                                  onChange={(e) =>
                                    this.updateItComponent(
                                      item.id,
                                      "type",
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                item.type
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <select
                                  className="cell-input"
                                  value={item.status}
                                  onChange={(e) =>
                                    this.updateItComponent(
                                      item.id,
                                      "status",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="">Select Status</option>
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                  <option value="Deprecated">Deprecated</option>
                                </select>
                              ) : (
                                <span
                                  className={`tag tag-${item.status?.toLowerCase()}`}
                                >
                                  {item.status}
                                </span>
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <>
                                  <button
                                    className="link-save"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        itComponents: prev.itComponents.map(
                                          (i) =>
                                            i.id === item.id
                                              ? { ...i, isEditing: false }
                                              : i
                                        ),
                                      }))
                                    }
                                  >
                                    ✓ Save
                                  </button>
                                  <button
                                    className="link-cancel"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        itComponents: prev.itComponents.map(
                                          (i) =>
                                            i.id === item.id
                                              ? {
                                                  ...i,
                                                  isEditing: false,
                                                  name: item.name,
                                                  componentId: item.componentId,
                                                }
                                              : i
                                        ),
                                      }))
                                    }
                                    style={{ marginLeft: 8 }}
                                  >
                                    ✕ Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    className="link-edit"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        itComponents: prev.itComponents.map(
                                          (i) =>
                                            i.id === item.id
                                              ? { ...i, isEditing: true }
                                              : i
                                        ),
                                      }))
                                    }
                                  >
                                    ✎ Edit
                                  </button>
                                  <button
                                    className="link-remove"
                                    onClick={() =>
                                      this.deleteItComponent(item.id)
                                    }
                                    style={{ marginLeft: 8 }}
                                  >
                                    ✖ Remove
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="sub-section" style={{ marginTop: 24 }}>
                    <div className="sub-section-header">
                      <div className="sub-section-title">Related Contracts</div>
                      <div className="sub-section-actions">
                        <button
                          className="btn btn-primary"
                          onClick={this.addRelatedContract}
                        >
                          + Add Contract
                        </button>
                      </div>
                    </div>
                    <div className="sub-section-meta">
                      {this.state.relatedContracts.length} items
                    </div>
                    <table className="subgrid">
                      <thead>
                        <tr>
                          <th>Contract</th>
                          <th>ID</th>
                          <th>Status</th>
                          <th>End Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {this.state.relatedContracts.map((item) => (
                          <tr key={item.id}>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.name}
                                  onChange={(e) =>
                                    this.updateRelatedContract(
                                      item.id,
                                      "name",
                                      e.target.value
                                    )
                                  }
                                  autoFocus
                                />
                              ) : (
                                item.name
                              )}
                            </td>
                            <td>{item.id}</td>
                            <td>
                              {item.isEditing ? (
                                <select
                                  className="cell-input"
                                  value={item.status ?? ""}
                                  onChange={(e) =>
                                    this.updateRelatedContract(
                                      item.id,
                                      "status",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="">Select Status</option>
                                  <option value="Active">Active</option>
                                  <option value="Expired">Expired</option>
                                  <option value="Terminated">Terminated</option>
                                </select>
                              ) : (
                                <span
                                  className={`tag tag-${item.status?.toLowerCase()}`}
                                >
                                  {item.status}
                                </span>
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="date"
                                  className="cell-input"
                                  value={
                                    item.endDate
                                      ? item.endDate.toISOString().slice(0, 10)
                                      : ""
                                  }
                                  onChange={(e) =>
                                    this.updateRelatedContract(
                                      item.id,
                                      "endDate",
                                      e.target.value
                                        ? new Date(e.target.value)
                                        : null
                                    )
                                  }
                                />
                              ) : item.endDate ? (
                                item.endDate.toISOString().slice(0, 10)
                              ) : (
                                ""
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <>
                                  <button
                                    className="link-save"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        relatedContracts:
                                          prev.relatedContracts.map((i) =>
                                            i.id === item.id
                                              ? { ...i, isEditing: false }
                                              : i
                                          ),
                                      }))
                                    }
                                  >
                                    ✓ Save
                                  </button>
                                  <button
                                    className="link-cancel"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        relatedContracts:
                                          prev.relatedContracts.map((i) =>
                                            i.id === item.id
                                              ? { ...i, isEditing: false }
                                              : i
                                          ),
                                      }))
                                    }
                                    style={{ marginLeft: 8 }}
                                  >
                                    ✕ Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    className="link-edit"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        relatedContracts:
                                          prev.relatedContracts.map((i) =>
                                            i.id === item.id
                                              ? { ...i, isEditing: true }
                                              : i
                                          ),
                                      }))
                                    }
                                  >
                                    ✎ Edit
                                  </button>
                                  <button
                                    className="link-remove"
                                    onClick={() =>
                                      this.deleteRelatedContract(item.id)
                                    }
                                    style={{ marginLeft: 8 }}
                                  >
                                    ✖ Remove
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/** Criticality & Risk **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.renewal ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-renewal"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.renewal}
                  aria-controls="accordion-renewal-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("renewal")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "renewal")}
                >
                  <div className="accordion-icon section-icon-yellow">
                    <WarningIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">
                      Criticality &amp; Risk
                    </div>
                    <div className="accordion-subtitle">
                      Business and sourcing risk visibility
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.renewal ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-renewal-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-renewal"
                  aria-hidden={!this.state.expanded.renewal}
                  style={{
                    maxHeight: this.state.expanded.renewal ? "600px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Criticality</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={criticality ?? ""}
                          onChange={(e) =>
                            this.handleChange("criticality", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Risk Rating</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={riskRating ?? ""}
                          onChange={(e) =>
                            this.handleChange("riskRating", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Criticality Description</div>
                      <div className="field-control">
                        <textarea
                          className="meta-value"
                          value={criticalityDescription ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "criticalityDescription",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>

                    {(criticality === "Critical" || criticality === "High") && (
                      <div
                        style={{ marginTop: 8, gridColumn: "1 / -1" }}
                        className="alert-warning"
                      >
                        <div>
                          <strong>Attention Required</strong>
                        </div>
                        <div style={{ marginTop: 4 }}>
                          This provider is critical to business operations.
                          Ensure continuity planning and regular risk
                          assessments are in place.
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/** Due Diligence **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.classification ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-classification"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.classification}
                  aria-controls="accordion-classification-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("classification")}
                  onKeyDown={(e) =>
                    this.handleAccordionKey(e, "classification")
                  }
                >
                  <div className="accordion-icon section-icon-green">
                    <TagIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">Due Diligence</div>
                    <div className="accordion-subtitle">
                      Governance and assurance tracking
                    </div>
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.classification ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-classification-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-classification"
                  aria-hidden={!this.state.expanded.classification}
                  style={{
                    maxHeight: this.state.expanded.classification
                      ? "400px"
                      : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Due Diligence Completed</div>
                      <div className="field-control">
                        <select
                          className="meta-value"
                          value={dueDiligenceCompleted ? "true" : "false"}
                          onChange={(e) =>
                            this.handleChange(
                              "dueDiligenceCompleted",
                              e.target.value === "true"
                            )
                          }
                        >
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Due Diligence Date</div>
                      <div className="field-control">
                        {this.renderDateInput(
                          "Due Diligence Date",
                          "dueDiligenceDate",
                          dueDiligenceDate
                        )}
                      </div>
                    </div>

                    <div className="field-row">
                      <div className="field-label">Due Diligence By</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={dueDiligenceBy ?? ""}
                          onChange={(e) =>
                            this.handleChange("dueDiligenceBy", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </React.Fragment>
        )}

        {this.state.activeTabIndex === 1 && (
          <div className="tab-placeholder">
            <div className="placeholder-icon">👥</div>
            <div className="placeholder-text">People tab content</div>
          </div>
        )}

        {this.state.activeTabIndex === 2 && (
          <div className="tab-placeholder">
            <div className="placeholder-icon">💬</div>
            <div className="placeholder-text">Collaboration tab content</div>
          </div>
        )}

        {this.state.activeTabIndex === 3 && (
          <div className="tab-placeholder">
            <div className="placeholder-icon">📁</div>
            <div className="placeholder-text">Documents tab content</div>
          </div>
        )}

        {this.state.activeTabIndex === 4 && (
          <div className="tab-placeholder">
            <div className="placeholder-icon">🕐</div>
            <div className="placeholder-text">History tab content</div>
          </div>
        )}
      </div>
    );
  }
}
