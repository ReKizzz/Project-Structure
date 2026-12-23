import { configureStore } from "@reduxjs/toolkit";
import shareSlice from "./shares/shareSlice";
import dashboardSlice from "./modules/dashboard/dashboardSlice";
import settingSlice from "./modules/setting/settingSlice";
import projectSlice from "./modules/project/projectSlice";
import zoneSlice from "./modules/zone/zoneSlice";
import buildingSlice from "./modules/building/buildingSlice";
import floorSlice from "./modules/floor/floorSlice";
import propertySlice from "./modules/property/propertySlice";
import caseCategorySlice from "./modules/caseCategory/caseCategorySlice";
import cmsCategorySlice from "./modules/cmsCategory/cmsCategorySlice";
import cmsSlice from "./modules/cms/cmsSlice";
import caseSlice from "./modules/case/caseSlice";
import bankTypeSlice from "./modules/bankType/bankTypeSlice";
import bankAccountSlice from "./modules/bankAccount/bankAccountSlice";
import emergencyContactTypeSlice from "./modules/emergencyContactType/emergencyContactTypeSlice";
import emergencyContactSlice from "./modules/emergencyContact/emergencyContactSlice";
import userSlice from "./modules/user/userSlice";
import residentSlice from "./modules/resident/residentSlice";
import familyMemberSlice from "./modules/familyMember/familyMemberSlice";
import catalogSlice from "./modules/catalog/catalogSlice";
import profileSlice from "./modules/profile/profileSlice";
import billingTemplateSlice from "./modules/billingTemplate/billingTemplateSlice";
import billingItemSlice from "./modules/billingItem/billingItemSlice";
import promotionBannerSlice from "./modules/promotionBanner/promotionBannerSlice";
import bookingTimeSlotSlice from "./modules/bookingTimeSlot/bookingTimeSlotSlice";
import residentBillingSlice from "./modules/residentBilling/residentBillingSlice";
import residentInvoiceSlice from "./modules/residentInvoice/residentInvoiceSlice";
import bookingSlice from "./modules/booking/bookingSlice";

export const stores = configureStore({
   reducer: {
    share: shareSlice,
    dashboard: dashboardSlice,
    setting: settingSlice,
    project: projectSlice,
    zone: zoneSlice,
    building: buildingSlice,
    floor: floorSlice,
    property: propertySlice,
    caseCategory: caseCategorySlice,
    cmsCategory: cmsCategorySlice,
    cms: cmsSlice,
    case: caseSlice,
    bankType: bankTypeSlice,
    bankAccount: bankAccountSlice,
    emergencyContactType: emergencyContactTypeSlice,
    emergencyContact: emergencyContactSlice,
    user: userSlice,
    resident: residentSlice,
    familyMember: familyMemberSlice,
    catalog: catalogSlice,
    profile: profileSlice,
    billingTemplate: billingTemplateSlice,
    billingItem: billingItemSlice,
    promotionBanner: promotionBannerSlice,
    bookingTimeSlot: bookingTimeSlotSlice,
    residentBilling: residentBillingSlice,
    residentInvoice: residentInvoiceSlice,
    booking: bookingSlice,
   },
   middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      serializableCheck: false
  })
})

export type RootState = ReturnType<typeof stores.getState>;
export type AppDispatch = typeof stores.dispatch;
