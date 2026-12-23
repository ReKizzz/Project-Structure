import { useCallback, useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Dropdown } from "primereact/dropdown";
import { imageUrl } from "../../../helpers/imageUrl";
import {
  FormValidationContext,
  useValidatedForm,
} from "../../../shares/formValidation";
import { profileUpdateSchema } from "../profileValidation";
import { useAppDispatch, useAppSelector } from "../../../shares/storeHooks";
import { ValidationMessage } from "../../../shares/ValidationMessage";
import { tooltipOptions } from "../../../constants/config";
import { payloadHandler } from "../../../helpers/handler";
import { Loading } from "../../../shares/Loading";
import { FormMainAction } from "../../../shares/FormMainAction";
import { Thumbnail } from "../../../shares/Thumbnail";
import { formBuilder } from "../../../helpers/formBuilder";
import { profilePayload } from "../profilePayload";
import { profileService } from "../profileService";
import { ActivityFormPage } from "../../../shares/createForms/ActivityFormPage";

const ownershipTypeOptions = [
  { label: "Individual", value: "INDIVIDUAL" },
  { label: "Company", value: "COMPANY" },
  { label: "Organization", value: "ORGANIZATION" },
];

export const ProfileUpdate = () => {
  const [loading, setLoading] = useState(false);
  const [payload, setPayload, validation] = useValidatedForm(
    profilePayload.update,
  );

  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.profile);

  const errors = validation.errors ?? {};

  const loadingData = useCallback(async () => {
    setLoading(true);
    try {
      await profileService.show(dispatch);
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const submitUpdate = async () => {
    if (loading) return;
    if (!validation.validate(profileUpdateSchema, payload)) return;

    setLoading(true);
    try {
      const form = formBuilder(payload, profilePayload.update, {
        spoofPut: true,
        fileFields: ["profile_photo"],
      });
      await profileService.update(dispatch, form);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadingData();
  }, [loadingData]);

  useEffect(() => {
    if (profile) {
      setPayload({
        ...profilePayload.update,
        ...profile,
        current_password: "",
      });
    }
  }, [profile, setPayload]);

  const photoPreview = imageUrl(payload.profile_photo);

  return (
    <FormValidationContext.Provider value={validation.errors}>
      <ActivityFormPage title="Ownership Profile" entityTypes={["ownership"]}>
        <Loading loading={loading} />
        <div className="grid">
          <div className="col-12 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="profile_photo" className="text-black">
                Profile photo
              </label>
              <Thumbnail
                label="Replace photo"
                preview={photoPreview}
                onSelect={(e) =>
                  payloadHandler(payload, e, "profile_photo", setPayload)
                }
              />
              <ValidationMessage field="profile_photo" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="fullname" className="text-black">
                Full Name
              </label>
              <InputText
                id="fullname"
                className="p-inputtext-sm text-black w-full"
                tooltipOptions={{ ...tooltipOptions }}
                placeholder="Enter full name"
                disabled={loading}
                invalid={Boolean(errors.fullname)}
                value={payload.fullname ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "fullname",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="fullname" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="ownership_type" className="text-black">
                Ownership Type
              </label>
              <Dropdown
                inputId="ownership_type"
                options={ownershipTypeOptions}
                optionLabel="label"
                optionValue="value"
                placeholder="Select type"
                disabled={loading}
                invalid={Boolean(errors.ownership_type)}
                value={payload.ownership_type ?? null}
                className="p-inputtext-sm text-black w-full"
                onChange={(e) =>
                  payloadHandler(payload, e.value, "ownership_type", setPayload)
                }
              />
              <ValidationMessage field="ownership_type" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="phone_number" className="text-black">
                Phone Number
              </label>
              <InputText
                id="phone_number"
                className="p-inputtext-sm text-black w-full"
                placeholder="Enter phone number"
                disabled={loading}
                invalid={Boolean(errors.phone_number)}
                value={payload.phone_number ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "phone_number",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="phone_number" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="company_name" className="text-black">
                Company Name
              </label>
              <InputText
                id="company_name"
                className="p-inputtext-sm text-black w-full"
                placeholder="Enter company name"
                disabled={loading}
                invalid={Boolean(errors.company_name)}
                value={payload.company_name ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "company_name",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="company_name" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="registration_no" className="text-black">
                Registration No
              </label>
              <InputText
                id="registration_no"
                className="p-inputtext-sm text-black w-full"
                placeholder="Enter registration no"
                disabled={loading}
                invalid={Boolean(errors.registration_no)}
                value={payload.registration_no ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "registration_no",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="registration_no" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="nrc_no" className="text-black">
                NRC No
              </label>
              <InputText
                id="nrc_no"
                className="p-inputtext-sm text-black w-full"
                placeholder="Enter NRC no"
                disabled={loading}
                invalid={Boolean(errors.nrc_no)}
                value={payload.nrc_no ?? ""}
                onChange={(e) =>
                  payloadHandler(payload, e.target.value, "nrc_no", setPayload)
                }
              />
              <ValidationMessage field="nrc_no" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="passport_no" className="text-black">
                Passport No
              </label>
              <InputText
                id="passport_no"
                className="p-inputtext-sm text-black w-full"
                placeholder="Enter passport no"
                disabled={loading}
                invalid={Boolean(errors.passport_no)}
                value={payload.passport_no ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "passport_no",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="passport_no" />
            </div>
          </div>

          <div className="col-12 md:col-6 lg:col-4 py-3">
            <div className="flex flex-column gap-2">
              <label htmlFor="current_password" className="text-black">
                Current Password (required*)
              </label>
              <Password
                inputId="current_password"
                className="w-full"
                inputClassName="p-inputtext-sm text-black w-full"
                pt={{
                  iconField: {
                    root: { className: "w-full" },
                  },
                }}
                feedback={false}
                toggleMask
                placeholder="Enter current password"
                disabled={loading}
                invalid={Boolean(errors.current_password)}
                value={payload.current_password ?? ""}
                onChange={(e) =>
                  payloadHandler(
                    payload,
                    e.target.value,
                    "current_password",
                    setPayload,
                  )
                }
              />
              <ValidationMessage field="current_password" />
            </div>
          </div>

          <FormMainAction
            cancel="Cancel"
            onCancel={() => void loadingData()}
            submit="Update"
            onSubmit={() => void submitUpdate()}
            loading={loading}
          />
        </div>
      </ActivityFormPage>
    </FormValidationContext.Provider>
  );
};
