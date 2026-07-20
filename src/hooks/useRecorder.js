import { useCallback, useEffect, useRef, useState } from 'react';

const preferredMimeTypes = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm'
];

function getRecorderSupport() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { supported: false, message: 'This browser does not support screen recording.' };
  }

  if (!window.isSecureContext) {
    return {
      supported: false,
      message: 'Screen recording requires a secure page. Open the app on localhost or HTTPS.'
    };
  }

  const getDisplayMedia = navigator.mediaDevices?.getDisplayMedia || navigator.getDisplayMedia;
  if (typeof getDisplayMedia !== 'function') {
    return {
      supported: false,
      message: 'Screen capture is unavailable here. Use the latest Chrome, Edge, or Firefox on localhost or HTTPS.'
    };
  }

  if (typeof globalThis.MediaRecorder !== 'function') {
    return {
      supported: false,
      message: 'Video recording is unavailable in this browser. Use the latest Chrome, Edge, or Firefox.'
    };
  }

  return { supported: true, getDisplayMedia, MediaRecorderCtor: globalThis.MediaRecorder };
}

async function requestDisplayStream(getDisplayMedia, includeAudio) {
  try {
    return await getDisplayMedia.call(navigator.mediaDevices || navigator, {
      video: { frameRate: 30 },
      audio: includeAudio
    });
  } catch (error) {
    const shouldRetryWithoutAudio = includeAudio && ['NotReadableError', 'NotSupportedError', 'TypeError'].includes(error?.name);
    if (!shouldRetryWithoutAudio) throw error;

    return getDisplayMedia.call(navigator.mediaDevices || navigator, {
      video: { frameRate: 30 },
      audio: false
    });
  }
}

export function useRecorder() {
  const [status, setStatus] = useState('idle');
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [settings, setSettings] = useState({ recordingType: 'full-screen', quality: '1080p', includeAudio: true });
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  const stopTimer = useCallback(() => {
    window.clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const cleanupStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const resetRecording = useCallback(() => {
    stopTimer();
    cleanupStream();
    chunksRef.current = [];
    recorderRef.current = null;
  }, [cleanupStream, stopTimer]);

  const startRecording = useCallback(async () => {
    setError('');
    setRecordedBlob(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');

    const support = getRecorderSupport();
    if (!support.supported) {
      setError(support.message);
      return;
    }

    try {
      const stream = await requestDisplayStream(support.getDisplayMedia, settings.includeAudio);
      streamRef.current = stream;
      chunksRef.current = [];
      const mimeType = typeof support.MediaRecorderCtor.isTypeSupported === 'function'
        ? preferredMimeTypes.find((type) => support.MediaRecorderCtor.isTypeSupported(type)) || ''
        : '';
      const recorder = new support.MediaRecorderCtor(stream, mimeType ? { mimeType } : undefined);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data?.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'video/webm' });
        setRecordedBlob(blob);
        setPreviewUrl(URL.createObjectURL(blob));
        setStatus('ready');
        resetRecording();
      };
      stream.getVideoTracks()[0]?.addEventListener('ended', () => {
        if (recorder.state !== 'inactive') recorder.stop();
      });

      recorder.start(1000);
      setDuration(0);
      setStatus('recording');
      timerRef.current = window.setInterval(() => setDuration((value) => value + 1), 1000);
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        setError('Screen permission was denied.');
      } else if (err.name === 'NotSupportedError') {
        setError('This browser accepted screen sharing but could not start recording. Try Chrome or Edge and disable audio if needed.');
      } else {
        setError(err.message);
      }
      resetRecording();
      setStatus('idle');
    }
  }, [previewUrl, resetRecording, settings.includeAudio]);

  const pauseRecording = useCallback(() => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.pause();
      stopTimer();
      setStatus('paused');
    }
  }, [stopTimer]);

  const resumeRecording = useCallback(() => {
    if (recorderRef.current?.state === 'paused') {
      recorderRef.current.resume();
      timerRef.current = window.setInterval(() => setDuration((value) => value + 1), 1000);
      setStatus('recording');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
      stopTimer();
      setStatus('processing');
    }
  }, [stopTimer]);

  const cancelRecording = useCallback(() => {
    resetRecording();
    setDuration(0);
    setStatus('idle');
    setRecordedBlob(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
  }, [previewUrl, resetRecording]);

  useEffect(() => () => {
    resetRecording();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl, resetRecording]);

  return {
    status,
    isRecording: status === 'recording',
    isPaused: status === 'paused',
    duration,
    error,
    settings,
    setSettings,
    recordedBlob,
    previewUrl,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    cancelRecording
  };
}
