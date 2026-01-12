import { IInputs, IOutputs } from "./generated/ManifestTypes";
import {
  ContractDetailsView,
  IProviderDetailsProps,
} from "./ProviderDetailsView";
import * as React from "react";
import { ICurrentValues } from "./types";

export class ProviderDetailsPage
  implements ComponentFramework.ReactControl<IInputs, IOutputs>
{
  private notifyOutputChanged: () => void;
  private currentValues: ICurrentValues = {} as ICurrentValues;

  /**
   * Empty constructor.
   */
  constructor() {
    // Empty
  }

  /**
   * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
   * Data-set values are not initialized here, use updateView.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
   * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
   * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
   */
  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary
  ): void {
    this.notifyOutputChanged = notifyOutputChanged;
  }

  /**
   * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
   * @returns ReactElement root react element for the control
   */
  public updateView(
    context: ComponentFramework.Context<IInputs>
  ): React.ReactElement {
    // Initialize currentValues from context only if they are not already set by user edits
    // Map existing contract fields to provider equivalents where appropriate
    this.currentValues.providerName =
      this.currentValues.providerName ??
      context.parameters.contractName?.raw ??
      "";
    this.currentValues.alias =
      this.currentValues.alias ?? context.parameters.alias?.raw ?? "";
    this.currentValues.description =
      this.currentValues.description ??
      context.parameters.description?.raw ??
      "";
    this.currentValues.providerStatus =
      this.currentValues.providerStatus ?? context.parameters.status?.raw ?? "";
    this.currentValues.providerType =
      this.currentValues.providerType ??
      context.parameters.productCategory?.raw ??
      "";
    // Dates and other fields can be mapped as needed; keep existing date fields as fallbacks
    this.currentValues.planDate =
      this.currentValues.planDate ??
      context.parameters.startDate?.raw ??
      undefined;
    this.currentValues.activeDate =
      this.currentValues.activeDate ??
      context.parameters.endDate?.raw ??
      undefined;
    // numeric/flags left as undefined on provider mapping by default

    const props: IProviderDetailsProps = {
      providerName: this.currentValues.providerName,
      alias: this.currentValues.alias,
      description: this.currentValues.description,
      providerStatus: this.currentValues.providerStatus,
      providerType: this.currentValues.providerType,
      planDate: this.currentValues.planDate,
      activeDate: this.currentValues.activeDate,
      onFieldChange: (
        name: keyof ICurrentValues,
        value: string | number | boolean | Date | null | undefined
      ) => {
        // Narrow the assignment using a switch to keep type-safety and map to our internal currentValues
        switch (name) {
          case "providerName":
          case "alias":
          case "description":
          case "providerStatus":
          case "providerType":
          case "providerId":
          case "legalName":
          case "tradingName":
          case "registrationNumber":
          case "country":
          case "city":
          case "addressLine1":
          case "addressLine2":
          case "state":
          case "postcode":
          case "primaryEmail":
          case "primaryPhone":
          case "criticality":
          case "criticalityDescription":
          case "riskRating":
          case "providerQuality":
          case "qualityRating":
          case "qualityDescription":
          case "dataProtectionCompliance":
          case "operationalResilience":
          case "slaAdherence":
          case "vpsScore":
          case "dueDiligenceBy":
            this.currentValues[name] = value as string | undefined;
            break;
          case "planDate":
          case "phaseInDate":
          case "activeDate":
          case "phaseOutDate":
          case "endOfLifeDate":
          case "dueDiligenceDate":
            this.currentValues[name] = value as Date | undefined;
            break;
          case "dueDiligenceCompleted":
            this.currentValues[name] = value as boolean | undefined;
            break;
          default:
            break;
        }
        if (this.notifyOutputChanged) {
          this.notifyOutputChanged();
        }
      },
    };

    return React.createElement(ContractDetailsView, props);
  }

  /**
   * It is called by the framework prior to a control receiving new data.
   * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
   */
  public getOutputs(): IOutputs {
    // Return current values to persist them back to the mapped form fields
    const outputs: IOutputs = {
      // Map provider values back into the control's outputs where appropriate
      contractName: this.currentValues.providerName,
      alias: this.currentValues.alias,
      description: this.currentValues.description,
      status: this.currentValues.providerStatus,
      productCategory: this.currentValues.providerType,
      startDate: this.currentValues.planDate,
      endDate: this.currentValues.activeDate,
      establishmentCost: undefined,
      annualContractValue: undefined,
      totalContractValue: undefined,
      autoRenewal: undefined,
      cancellationNoticePeriod: undefined,
    };
    return outputs;
  }

  /**
   * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
   * i.e. cancelling any pending remote calls, removing listeners, etc.
   */
  public destroy(): void {
    // Add code to cleanup control if necessary
  }
}
