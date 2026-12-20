import { useCrudList } from "./useCrudList";

export function useAddress () {
    const {
        items: addresses,
        sortOrder,
        addItem : addAddress,
        editItem : editAddress,
        deleteItems : deleteAddresses,
        getItemById : getAddressById,
        sortByField,
    } = useCrudList("addresses")

    return{
        addresses,
        sortOrder,
        addAddress,
        editAddress,
        deleteAddresses,
        getAddressById,
        sortByField
    };
    
}