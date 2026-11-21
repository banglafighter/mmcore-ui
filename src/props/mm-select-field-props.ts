import {WebDefaultInputFieldPropsBase} from "./mm-input-common-props";
import {MixType, UIComponentProps, UINode} from "mmcore";
import {FieldValueType} from "./mm-field-engine-props";

export interface WebSelectFieldPropsBase extends WebDefaultInputFieldPropsBase {
    options: Record<string, MixType>[]
    labelKey: string
    valueKey: string
    optionKey?: string
    multiple?: boolean
    placeholder?: string
    showClear?: boolean
    isTagMode?: boolean
    isSearchable?: boolean

    customOption?: (item: any, labelKey: string, valueKey: string, options: Record<string, MixType>[]) => UINode
    emptyOptionContent?: UINode
    createNewItem?: (searchText: string, setNewOptions: (newOptions: Record<string, MixType>[]) => void) => void
    createTagOptions?: (value: FieldValueType, setNewOptions: (newOptions: Record<string, MixType>[]) => void) => void
    loadNewItem?: (searchText: string, updateLoader: (isLoading: boolean) => void, setNewOptions: (newOptions: Record<string, MixType>[]) => void, defaultValue?: any) => void
    loadUrlItem?: (defaultValue?: any) => Promise<Record<string, MixType>[]>
    searchKeys?: string[]
}

export type WebSelectFieldProps = WebSelectFieldPropsBase & UIComponentProps<"select">