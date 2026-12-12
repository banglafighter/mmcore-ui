export interface WebCameraProps {
    width?: number
    height?: number
    quality?: number
    fileName?: string
    className?: string
    preferredCamera?: string
    autoStart?: boolean
    disabled?: boolean
    onCapture: (file: File) => void | Promise<void>
    onCancel?: () => void
    onError?: (error: Error) => void
    mirrorPreview?: boolean
}