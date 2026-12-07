import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Text , Button } from "react-native";


function Camera() {
    const [per, setCameraPer] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);
    const [result, setResult] = useState("");
    if (!per) {
        return (
            <Text style={{marginTop:300}}>
                No Permission
            </Text>
        )
    }
    if (!per.granted) {
        return (
            <>
            <Text style={{marginTop:300}}>
                No Permission
            </Text>
            <Button title="give per" onPress={setCameraPer} />
            </>
        )

    }

    function handleBarcodeScanned({ type, data }) {
        setResult({ type, data });
    }
    return (
        <>

            <CameraView
                onBarcodeScanned={true ? handleBarcodeScanned:0}
                style={{ flex: 1 }}

            />

            {
                result &&
                <>
                    <Text>
                        {result.type}
                    </Text>
                    <Text>
                        {result.data}
                    </Text>




                </>
            }




        </>
    )
}

export default Camera; 