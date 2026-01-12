// @ts-nocheck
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
  SearchIcon,
  ChevronDownIcon,
} from "./icons";

export type FieldValue = string | number | boolean | Date | null | undefined;

export interface IContractDetailsProps {
  contractName?: string;
  alias?: string;
  description?: string;
  status?: string;
  productCategory?: string;
  startDate?: Date;
  endDate?: Date;
  establishmentCost?: number | null;
  annualContractValue?: number | null;
  totalContractValue?: number | null;
  autoRenewal?: boolean;
  cancellationNoticePeriod?: number | null;
  onFieldChange?: (name: keyof ICurrentValues, value: FieldValue) => void;
}

interface IContractDetailsState {
  activeTabIndex: number;
  expanded: {
    overview: boolean;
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
  // Quick search input state
  searchOpen: boolean;
  searchQuery?: string;
  // People relationships
  teams: { id: string; name: string }[];
  organisations: { id: string; name: string }[];
  availableTeams: { id: string; name: string }[];
  availableOrgs: { id: string; name: string }[];
  teamPickerOpen: boolean;
  teamSearch?: string;
  orgPickerOpen: boolean;
  orgSearch?: string;
  comments: { id: string; author: string; text: string; createdAt: Date }[];
  newCommentText?: string;
  // History / activity
  activities: {
    id: string;
    actorName: string;
    actorAvatar?: string;
    type: string;
    title: string;
    target?: string;
    details?: string;
    createdAt: Date;
  }[];
  activityFilter?: string;
}

export class ContractDetailsView extends React.Component<
  IContractDetailsProps,
  IContractDetailsState
> {
  state: IContractDetailsState = {
    activeTabIndex: 0,
    expanded: {
      overview: true,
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
    // search state
    searchOpen: false,
    searchQuery: "",
    // people relationships
    teams: [],
    organisations: [],
    availableTeams: [
      { id: "t1", name: "Development Team" },
      { id: "t2", name: "Support Team" },
      { id: "t3", name: "Product Management" },
      { id: "t4", name: "IT Department" },
    ],
    availableOrgs: [
      { id: "o1", name: "IT Department" },
      { id: "o2", name: "Engineering Division" },
      { id: "o3", name: "Product Organization" },
      { id: "o4", name: "Operations Unit" },
      { id: "o5", name: "Customer Success" },
      { id: "o6", name: "Sales & Marketing" },
    ],
    teamPickerOpen: false,
    teamSearch: "",
    orgPickerOpen: false,
    orgSearch: "",
    // comments
    comments: [],
    newCommentText: "",
    // activity history (sample data)
    activities: [
      {
        id: "a1",
        actorName: "Sarah Chen",
        actorAvatar: undefined,
        type: "update",
        title: "Application Details",
        details: "Changed Business Criticality from Medium to High",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: "a2",
        actorName: "Mike Johnson",
        actorAvatar: undefined,
        type: "create",
        title: "Application Record",
        details: undefined,
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      },
      {
        id: "a3",
        actorName: "Emma Davis",
        actorAvatar: undefined,
        type: "assigned",
        title: "Application",
        details: "Assigned to David Lee",
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      },
      {
        id: "a4",
        actorName: "David Lee",
        actorAvatar: undefined,
        type: "comment",
        title: "Application Review",
        details: "Looks great! Ready to proceed.",
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      },
      {
        id: "a5",
        actorName: "Admin System",
        actorAvatar: undefined,
        type: "update",
        title: "Hosting Type",
        details: "Changed from Cloud to On-Premise",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
    ],
    activityFilter: "All",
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

  // Toggle the small search input for quick filtering
  toggleSearch = () => {
    this.setState((prev) => ({
      searchOpen: !prev.searchOpen,
      searchQuery: "",
    }));
  };

  handleSearchChange = (value: string) => {
    this.setState({ searchQuery: value });
  };

  // People picker handlers
  toggleTeamPicker = () => {
    this.setState((prev) => ({
      teamPickerOpen: !prev.teamPickerOpen,
      teamSearch: "",
    }));
  };

  setTeamSearch = (value: string) => {
    this.setState({ teamSearch: value });
  };

  selectTeam = (item: { id: string; name: string }) => {
    this.setState((prev) => ({
      teams: prev.teams.some((t) => t.id === item.id)
        ? prev.teams
        : [...prev.teams, item],
      teamPickerOpen: false,
      teamSearch: "",
    }));
  };

  removeTeam = (id: string) => {
    this.setState((prev) => ({ teams: prev.teams.filter((t) => t.id !== id) }));
  };

  toggleOrgPicker = () => {
    this.setState((prev) => ({
      orgPickerOpen: !prev.orgPickerOpen,
      orgSearch: "",
    }));
  };

  setOrgSearch = (value: string) => {
    this.setState({ orgSearch: value });
  };

  selectOrg = (item: { id: string; name: string }) => {
    this.setState((prev) => ({
      organisations: prev.organisations.some((o) => o.id === item.id)
        ? prev.organisations
        : [...prev.organisations, item],
      orgPickerOpen: false,
      orgSearch: "",
    }));
  };

  removeOrg = (id: string) => {
    this.setState((prev) => ({
      organisations: prev.organisations.filter((o) => o.id !== id),
    }));
  };

  // Comments handlers
  handleCommentChange = (value: string) => {
    this.setState({ newCommentText: value });
  };

  submitComment = () => {
    const text = (this.state.newCommentText ?? "").trim();
    if (!text) return;
    const comment = {
      id: Date.now().toString(),
      author: "Current User",
      text,
      createdAt: new Date(),
    };
    this.setState((prev) => ({
      comments: [...prev.comments, comment],
      newCommentText: "",
    }));
  };

  handleCommentKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      this.submitComment();
    }
  };

  // Returns a simple relative time for recent messages
  formatRelativeTime = (date: Date) => {
    const diff = (Date.now() - date.getTime()) / 1000;
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleString();
  };

  // Activity filter and grouping helpers
  setActivityFilter = (value: string) => {
    this.setState({ activityFilter: value });
  };

  getFilteredActivities = () => {
    const f = this.state.activityFilter ?? "All";
    if (f === "All") return this.state.activities;
    return this.state.activities.filter((a) => a.type === f);
  };

  groupActivities = (activities: typeof this.state.activities) => {
    const groups: Record<string, typeof activities> = {
      Today: [],
      Yesterday: [],
      Earlier: [],
    };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    activities.forEach((a) => {
      const d = new Date(a.createdAt);
      if (d >= today) groups.Today.push(a);
      else if (d >= yesterday) groups.Yesterday.push(a);
      else groups.Earlier.push(a);
    });

    return Object.keys(groups).map((k) => ({ label: k, items: groups[k] }));
  };

  // Expand or collapse all accordion sections
  toggleAllSections = () => {
    const anyClosed = Object.values(this.state.expanded).some((v) => !v);
    const keys = Object.keys(
      this.state.expanded
    ) as (keyof IContractDetailsState["expanded"])[];
    const newExpanded = {} as IContractDetailsState["expanded"];
    keys.forEach((k) => {
      newExpanded[k] = anyClosed;
    });

    this.setState({ expanded: newExpanded });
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

  renderDateInput(label: string, name: keyof ICurrentValues, value?: Date) {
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
      contractName,
      alias,
      description,
      status,
      productCategory,
      startDate,
      endDate,
      establishmentCost,
      annualContractValue,
      totalContractValue,
      autoRenewal,
      cancellationNoticePeriod,
    } = this.props;

    const allOpen = Object.values(this.state.expanded).every(Boolean);

    return (
      <div className="contract-page">
        {/* Header: title + tags + actions */}
        <div className="cd-header">
          <div className="cd-header-left">
            <div className="header-top-row">
              <div className="contract-title" role="heading" aria-level={1}>
                <div className="contract-name">
                  {contractName ?? "Contract Name (sample)"}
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

                  {productCategory &&
                  productCategory.toLowerCase() !== "val" ? (
                    <span
                      className="tag tag-pill product-category"
                      style={this.getTagStyle(productCategory)}
                    >
                      {productCategory}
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
                  status === "Active" ? "tag-active" : "tag-pill"
                }`}
              >
                {status ?? "(Not set)"}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs (accessible) */}
        <div className="cd-tabs-container">
          <div
            className="cd-tabs"
            role="tablist"
            aria-label="Contract page tabs"
          >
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
        </div>

        {/* Actions below tabs, right aligned */}
        <div className="tabs-actions-row">
          <div className="tab-actions" role="group" aria-label="Tab actions">
            {this.state.searchOpen && (
              <input
                className="small-search"
                placeholder="Search sections..."
                value={this.state.searchQuery}
                onChange={(e) => this.handleSearchChange(e.target.value)}
              />
            )}

            <button
              className={`icon-btn search-btn ${
                this.state.searchOpen ? "open" : ""
              }`}
              aria-label="Search"
              aria-pressed={this.state.searchOpen}
              onClick={this.toggleSearch}
            >
              <SearchIcon />
            </button>

            <button
              className={`icon-btn chevron ${allOpen ? "open" : ""}`}
              aria-label="Expand all sections"
              aria-pressed={allOpen}
              onClick={this.toggleAllSections}
            >
              <ChevronDownIcon />
            </button>
          </div>
        </div>

        {this.state.activeTabIndex === 0 && (
          <React.Fragment>
            {/* Fact Sheet as accordion sections */}
            <div className="accordion-list">
              {/** Contract Overview **/}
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
                    <div className="accordion-title">Contract Overview</div>
                    <div className="accordion-subtitle">
                      Key contract identifiers and description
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
                    maxHeight: this.state.expanded.overview ? "600px" : "0px",
                  }}
                >
                  <div className="fields-grid">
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
                      <div className="field-label">Product Category</div>
                      <div className="field-control">
                        <input
                          className="meta-value"
                          value={productCategory ?? ""}
                          onChange={(e) =>
                            this.handleChange("productCategory", e.target.value)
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

              {/** Contract Term & Lifecycle **/}
              <div
                className={`card accordion-section ${
                  this.state.expanded.term ? "is-open" : ""
                }`}
              >
                <div
                  id="accordion-term"
                  className="accordion-head"
                  role="button"
                  aria-expanded={this.state.expanded.term}
                  aria-controls="accordion-term-content"
                  tabIndex={0}
                  onClick={() => this.toggleSection("term")}
                  onKeyDown={(e) => this.handleAccordionKey(e, "term")}
                >
                  <div className="accordion-icon section-icon-purple">
                    <CalendarIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">Contract Term</div>
                    {/* <div className="accordion-subtitle">
                      Contract duration
                    </div> */}
                  </div>
                  <div
                    className={`accordion-chev ${
                      this.state.expanded.term ? "open" : ""
                    }`}
                  >
                    ▾
                  </div>
                </div>
                <div
                  id="accordion-term-content"
                  className="accordion-content"
                  role="region"
                  aria-labelledby="accordion-term"
                  aria-hidden={!this.state.expanded.term}
                  style={{
                    maxHeight: this.state.expanded.term ? "400px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Start Date</div>
                      <div className="field-control">
                        {this.renderDateInput(
                          "Start Date",
                          "startDate",
                          startDate
                        )}
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">End Date</div>
                      <div className="field-control">
                        {this.renderDateInput("End Date", "endDate", endDate)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/** Commercial & Financials **/}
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
                  <div className="accordion-icon section-icon-green">
                    <DollarIcon />
                  </div>
                  <div className="accordion-meta">
                    <div className="accordion-title">
                      Commercial &amp; Financials
                    </div>
                    <div className="accordion-subtitle">
                      Financial value and cost breakdown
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
                      <div className="field-label">Establishment Cost</div>
                      <div className="field-control">
                        {this.renderCurrencyInput(
                          "Establishment Cost",
                          "establishmentCost",
                          establishmentCost
                        )}
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Annual Contract Value</div>
                      <div className="field-control">
                        {this.renderCurrencyInput(
                          "Annual Contract Value",
                          "annualContractValue",
                          annualContractValue
                        )}
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Total Contract Value</div>
                      <div className="field-control">
                        {this.renderCurrencyInput(
                          "Total Contract Value",
                          "totalContractValue",
                          totalContractValue
                        )}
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
                      Linked IT components and vendors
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
                      <div className="sub-section-title">Providers</div>
                      <div className="sub-section-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() =>
                            this.setState((prev) => ({
                              providers: [
                                ...prev.providers,
                                {
                                  id: Date.now().toString(),
                                  name: "",
                                  providerId: "",
                                  type: "",
                                  description: "",
                                  isEditing: true,
                                },
                              ],
                            }))
                          }
                        >
                          + Add Provider
                        </button>
                      </div>
                    </div>
                    <div className="sub-section-meta">
                      {this.state.providers.length} items
                    </div>
                    <table className="subgrid">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>ID</th>
                          <th>Type</th>
                          <th>Description</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {this.state.providers.map((item) => (
                          <tr key={item.id}>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.name}
                                  onChange={(e) =>
                                    this.updateProvider(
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
                                  value={item.providerId}
                                  onChange={(e) =>
                                    this.updateProvider(
                                      item.id,
                                      "providerId",
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                item.providerId
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.type}
                                  onChange={(e) =>
                                    this.updateProvider(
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
                                <input
                                  type="text"
                                  className="cell-input"
                                  value={item.description}
                                  onChange={(e) =>
                                    this.updateProvider(
                                      item.id,
                                      "description",
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                item.description
                              )}
                            </td>
                            <td>
                              {item.isEditing ? (
                                <>
                                  <button
                                    className="link-save"
                                    onClick={() =>
                                      this.setState((prev) => ({
                                        providers: prev.providers.map((i) =>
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
                                        providers: prev.providers.map((i) =>
                                          i.id === item.id
                                            ? {
                                                ...i,
                                                isEditing: false,
                                                name: item.name,
                                                providerId: item.providerId,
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
                                        providers: prev.providers.map((i) =>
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
                                    onClick={() => this.deleteProvider(item.id)}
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

              {/** Renewal & Exit Conditions **/}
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
                      Renewal &amp; Exit Conditions
                    </div>
                    <div className="accordion-subtitle">
                      Auto-renewal and cancellation terms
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
                    maxHeight: this.state.expanded.renewal ? "400px" : "0px",
                  }}
                >
                  <div className="fields-grid">
                    <div className="field-row">
                      <div className="field-label">Auto-Renewal</div>
                      <div className="field-control">
                        <select
                          className="meta-value"
                          value={autoRenewal ? "true" : "false"}
                          onChange={(e) =>
                            this.handleChange(
                              "autoRenewal",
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
                      <div className="field-label">
                        Cancellation Notice (Days)
                      </div>
                      <div className="field-control">
                        <input
                          type="number"
                          className="meta-value"
                          value={cancellationNoticePeriod ?? ""}
                          onChange={(e) =>
                            this.handleChange(
                              "cancellationNoticePeriod",
                              e.target.value === ""
                                ? null
                                : Number(e.target.value)
                            )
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
          <div className="accordion-list">
            <div className={`card accordion-section is-open`}>
              <div className="accordion-head" role="button" tabIndex={0}>
                <div className="accordion-icon section-icon-purple">
                  <PeopleIcon />
                </div>
                <div className="accordion-meta">
                  <div className="accordion-title">Team</div>
                  <div className="accordion-subtitle">Linked teams</div>
                </div>
              </div>

              <div className="accordion-content" style={{ maxHeight: "400px" }}>
                <div className="sub-section">
                  <div className="relationship-list">
                    {this.state.teams.map((t) => (
                      <div key={t.id} className="relationship-pill">
                        <span>{t.name}</span>
                        <button
                          className="link-remove"
                          aria-label={`Remove ${t.name}`}
                          onClick={() => this.removeTeam(t.id)}
                        >
                          ✖
                        </button>
                      </div>
                    ))}

                    <div
                      className="relationship-add"
                      onClick={this.toggleTeamPicker}
                      role="button"
                      tabIndex={0}
                    >
                      <span>+ Add relationship</span>
                    </div>

                    {this.state.teamPickerOpen && (
                      <div className="relationship-dropdown">
                        <input
                          className="relationship-search"
                          placeholder="Search teams..."
                          value={this.state.teamSearch}
                          onChange={(e) => this.setTeamSearch(e.target.value)}
                        />
                        <div className="relationship-results">
                          {this.state.availableTeams
                            .filter((a) =>
                              a.name
                                .toLowerCase()
                                .includes(
                                  (this.state.teamSearch ?? "").toLowerCase()
                                )
                            )
                            .map((a) => (
                              <div
                                key={a.id}
                                className="relationship-item"
                                onClick={() => this.selectTeam(a)}
                              >
                                {a.name}
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`card accordion-section is-open`}
              style={{ marginTop: 12 }}
            >
              <div className="accordion-head" role="button" tabIndex={0}>
                <div className="accordion-icon section-icon-cyan">
                  <PeopleIcon />
                </div>
                <div className="accordion-meta">
                  <div className="accordion-title">Organisation</div>
                  <div className="accordion-subtitle">Linked organisations</div>
                </div>
              </div>

              <div className="accordion-content" style={{ maxHeight: "400px" }}>
                <div className="sub-section">
                  <div className="relationship-list">
                    {this.state.organisations.map((o) => (
                      <div key={o.id} className="relationship-pill">
                        <span>{o.name}</span>
                        <button
                          className="link-remove"
                          aria-label={`Remove ${o.name}`}
                          onClick={() => this.removeOrg(o.id)}
                        >
                          ✖
                        </button>
                      </div>
                    ))}

                    <div
                      className="relationship-add"
                      onClick={this.toggleOrgPicker}
                      role="button"
                      tabIndex={0}
                    >
                      <span>+ Add relationship</span>
                    </div>

                    {this.state.orgPickerOpen && (
                      <div className="relationship-dropdown">
                        <input
                          className="relationship-search"
                          placeholder="Search organisations..."
                          value={this.state.orgSearch}
                          onChange={(e) => this.setOrgSearch(e.target.value)}
                        />
                        <div className="relationship-results">
                          {this.state.availableOrgs
                            .filter((a) =>
                              a.name
                                .toLowerCase()
                                .includes(
                                  (this.state.orgSearch ?? "").toLowerCase()
                                )
                            )
                            .map((a) => (
                              <div
                                key={a.id}
                                className="relationship-item"
                                onClick={() => this.selectOrg(a)}
                              >
                                {a.name}
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {this.state.activeTabIndex === 2 && (
          <div className="comments-wrapper">
            <div className="comments-main">
              {this.state.comments.length === 0 ? (
                <div
                  className="comments-empty"
                  role="status"
                  aria-live="polite"
                >
                  <div className="comments-empty-icon">
                    <CollaborationIcon className="collab-icon" />
                  </div>
                  <div className="comments-empty-title">No comments yet</div>
                  <div className="comments-empty-sub">
                    Start the conversation by adding a comment below
                  </div>
                </div>
              ) : (
                <div className="comments-list">
                  {this.state.comments.map((c) => (
                    <div key={c.id} className="comment-item">
                      <div className="comment-content">
                        <div className="comment-header">
                          <div className="comment-author">{c.author}</div>
                          <div className="comment-timestamp">
                            {this.formatRelativeTime(c.createdAt)}
                          </div>
                        </div>
                        <div className="comment-text">{c.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="comments-input-row">
              <textarea
                className="comment-textarea"
                placeholder="Add a comment..."
                value={this.state.newCommentText}
                onChange={(e) => this.handleCommentChange(e.target.value)}
                onKeyDown={this.handleCommentKeyDown}
                aria-label="Add a comment"
              />

              <button
                className="comment-send-btn"
                aria-label="Send comment"
                onClick={this.submitComment}
                disabled={(this.state.newCommentText ?? "").trim() === ""}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22 2L11 13"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 2L15 22L11 13L2 9L22 2Z"
                    stroke="#fff"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="comments-tip">
              Press Enter to send, Shift+Enter for new line
            </div>
          </div>
        )}

        {this.state.activeTabIndex === 3 && (
          <div className="tab-placeholder">
            <div className="placeholder-icon">📁</div>
            <div className="placeholder-text">Documents tab content</div>
          </div>
        )}

        {this.state.activeTabIndex === 4 && (
          <div className="card history-card">
            <div className="history-header">
              <div className="history-title">Recent Activity</div>
              <div className="history-actions">
                <select
                  className="history-filter"
                  value={this.state.activityFilter}
                  onChange={(e) => this.setActivityFilter(e.target.value)}
                  aria-label="Filter activity by type"
                >
                  <option>All</option>
                  <option value="update">Updates</option>
                  <option value="create">Creates</option>
                  <option value="assigned">Assignments</option>
                  <option value="comment">Comments</option>
                </select>
              </div>
            </div>

            <div className="history-body">
              {this.groupActivities(this.getFilteredActivities()).map((g) => (
                <div key={g.label} className="activity-group">
                  <div className="group-label">{g.label}</div>

                  <div className="activity-list">
                    <div className="timeline-line" />
                    {g.items.map((a) => (
                      <div key={a.id} className="activity-row">
                        <div className="activity-avatar">
                          {a.actorName.split(" ")[0][0]}
                        </div>
                        <div className="activity-content">
                          <div className="activity-meta">
                            <strong>{a.actorName}</strong>
                            <span> </span>
                            {a.type === "update" && <span>updated</span>}
                            {a.type === "create" && <span>created</span>}
                            {a.type === "assigned" && <span>assigned</span>}
                            {a.type === "comment" && <span>commented on</span>}
                            <strong> {a.title}</strong>
                          </div>
                          {a.details && (
                            <div className="activity-details">{a.details}</div>
                          )}
                          <div className="activity-time">
                            {this.formatRelativeTime(a.createdAt)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="group-sep" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
}
