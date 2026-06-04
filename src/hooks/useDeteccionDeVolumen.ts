import { useRef, useState } from "react";
import { Audio } from "expo-av";

export function useDeteccionVolumen() {
  const [
    nivelDeVolumen,
    setNivelDeVolumen,
  ] = useState(0);

  const grabacionRef =
    useRef<Audio.Recording | null>(
      null
    );

  async function iniciarDeteccion() {
    try {
      const permiso =
        await Audio.requestPermissionsAsync();

      if (!permiso.granted) {
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const grabacion =
        new Audio.Recording();

      await grabacion.prepareToRecordAsync({
        ...Audio.RecordingOptionsPresets.HIGH_QUALITY,
        isMeteringEnabled: true,
      });

      grabacion.setProgressUpdateInterval(
        50
      );

      grabacion.setOnRecordingStatusUpdate(
        (estado) => {
          if (
            !estado.isRecording ||
            estado.metering == null
          ) {
            return;
          }

          const db =
            estado.metering;

          // -160 -> 0
          const normalizado = Math.max(
            0,
            Math.min(
              1,
              (db + 60) / 60
            )
          );

          setNivelDeVolumen(
            normalizado
          );
        }
      );

      await grabacion.startAsync();

      grabacionRef.current =
        grabacion;
    } catch (error) {
      console.log(error);
    }
  }

  async function detenerDeteccion() {
    try {
      if (!grabacionRef.current) {
        return;
      }

      await grabacionRef.current.stopAndUnloadAsync();

      grabacionRef.current = null;

      setNivelDeVolumen(0);
    } catch (error) {
      console.log(error);
    }
  }

  return {
    nivelDeVolumen,
    iniciarDeteccion,
    detenerDeteccion,
  };
}