import { IFamily } from "../Schema/FamilySchema.js";
type FindFamilyResult = {
    success: false;
    message: string;
} | {
    success: true;
    family: IFamily | null;
};
export declare const FindUSerFamily: (user_id: string) => Promise<FindFamilyResult>;
export declare const ComeToFamily: (inviterID: string, newMemberID: string) => Promise<{
    success: boolean;
    message: string;
    family?: undefined;
} | {
    success: boolean;
    message: string;
    family: import("mongoose").Document<unknown, {}, IFamily, {}, import("mongoose").DefaultSchemaOptions> & IFamily & Required<{
        _id: string;
    }> & {
        __v: number;
    } & {
        id: string;
    };
}>;
export declare const DeleteFromFamily: (userID: string) => Promise<{
    family?: undefined;
    success: boolean;
    message: string;
} | {
    success: boolean;
    message: string;
    family: null;
} | {
    success: boolean;
    message: string;
    family: import("mongoose").Document<unknown, {}, IFamily, {}, import("mongoose").DefaultSchemaOptions> & IFamily & Required<{
        _id: string;
    }> & {
        __v: number;
    } & {
        id: string;
    };
}>;
export {};
//# sourceMappingURL=Family.request.d.ts.map