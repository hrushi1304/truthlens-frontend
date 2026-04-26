import { useState, useCallback, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import { detectImage } from '../lib/api'
import ImageResult from './ImageResult'
import toast from 'react-hot-toast'

export default function ImageDetector() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const resultRef = useRef(null)

  const onDrop = useCallback((accepted) => {
    const f = accepted[0]
    if (!f) return
    setFile(f)
    setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
    disabled: loading,
  })

  const handleDetect = async () => {
    if (!file || loading) return
    setLoading(true)
    setResult(null)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await detectImage(formData)
      setResult(res.data)
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      const msg = err.response?.data?.detail || 'Image analysis failed. Check backend is running.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Drop zone */}
      {!preview ? (
        <div
          {...getRootProps()}
          style={{
            ...styles.dropzone,
            borderColor: isDragActive ? 'rgba(79,251,223,0.5)' : 'rgba(90,100,180,0.2)',
            background: isDragActive ? 'rgba(79,251,223,0.04)' : 'transparent',
          }}
        >
          <input {...getInputProps()} />
          <div style={styles.dropInner}>
            <div style={styles.dropIcon}>🖼️</div>
            <p style={styles.dropTitle}>
              {isDragActive ? 'Drop it here' : 'Drop an image here'}
            </p>
            <p style={styles.dropSub}>
              or click to browse — PNG, JPG, WEBP supported
            </p>
          </div>
        </div>
      ) : (
        <div style={styles.previewWrap}>
          {/* Image preview */}
          <div style={styles.previewImgWrap}>
            <img
              src={preview}
              alt="uploaded"
              style={{
                ...styles.previewImg,
                opacity: loading ? 0.4 : 1,
              }}
            />
            {loading && (
              <div style={styles.scanOverlay}>
                <div style={styles.scanLine} />
              </div>
            )}
          </div>

          {/* File info + change */}
          <div style={styles.previewMeta}>
            <div>
              <p style={styles.fileName}>{file?.name}</p>
              <p style={styles.fileSize}>
                {file ? `${(file.size / 1024).toFixed(1)} KB` : ''}
              </p>
            </div>
            <button
              onClick={() => {
                setFile(null)
                setPreview(null)
                setResult(null)
              }}
              style={styles.changeBtn}
              disabled={loading}
            >
              Change Image
            </button>
          </div>
        </div>
      )}

      {/* Analyze button */}
      {preview && (
        <div style={styles.btnRow}>
          <button
            onClick={handleDetect}
            disabled={!file || loading}
            style={{
              ...styles.analyzeBtn,
              opacity: file && !loading ? 1 : 0.45,
            }}
          >
            {loading ? (
              <><Spinner /> Analyzing image…</>
            ) : (
              'Analyze Image →'
            )}
          </button>
          {loading && (
            <p style={styles.loadingNote}>
              CLIP ViT-B/32 + PatchShuffle running — takes 5–15 seconds
            </p>
          )}
        </div>
      )}

      {/* Result */}
      {result && (
        <div ref={resultRef} style={styles.resultWrap}>
          <ImageResult result={result} imagePreview={preview} />
        </div>
      )}
    </div>
  )
}

function Spinner() {
  return (
    <div style={{
      width: 16, height: 16,
      border: '2px solid rgba(3,4,13,0.25)',
      borderTopColor: '#03040D',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      display: 'inline-block', flexShrink: 0,
    }} />
  )
}

const styles = {
  dropzone: {
    border: '1.5px dashed',
    borderRadius: 14, padding: '52px 24px',
    textAlign: 'center', cursor: 'pointer',
    transition: 'all 0.2s', marginBottom: 14,
  },
  dropInner: {},
  dropIcon: { fontSize: 40, marginBottom: 14 },
  dropTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600, fontSize: 17,
    marginBottom: 8, color: 'var(--text)',
  },
  dropSub: { color: 'var(--muted)', fontSize: 13 },

  previewWrap: { marginBottom: 14 },
  previewImgWrap: {
    borderRadius: 12, overflow: 'hidden',
    background: 'rgba(0,0,0,0.4)',
    display: 'flex', justifyContent: 'center',
    alignItems: 'center', marginBottom: 12,
    position: 'relative', minHeight: 200,
    maxHeight: 340,
  },
  previewImg: {
    maxWidth: '100%', maxHeight: 340,
    objectFit: 'contain', display: 'block',
    transition: 'opacity 0.3s',
  },
  scanOverlay: {
    position: 'absolute', inset: 0,
    borderRadius: 12, overflow: 'hidden',
    pointerEvents: 'none',
  },
  scanLine: {
    position: 'absolute', left: 0, right: 0, height: 2,
    background: 'linear-gradient(90deg, transparent, #4FFBDF, transparent)',
    animation: 'scanLine 1.6s linear infinite',
    boxShadow: '0 0 14px #4FFBDF',
  },
  previewMeta: {
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: 12,
  },
  fileName: { fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 2 },
  fileSize: { fontSize: 12, color: 'var(--muted)' },
  changeBtn: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--border)',
    color: 'var(--muted)', borderRadius: 8,
    padding: '7px 16px', fontSize: 13,
    cursor: 'pointer',
    fontFamily: "'Figtree', sans-serif",
    flexShrink: 0,
  },
  btnRow: {
    display: 'flex', alignItems: 'center',
    gap: 16, flexWrap: 'wrap',
  },
  analyzeBtn: {
    background: 'linear-gradient(135deg, #4FFBDF, #7C6FFF)',
    border: 'none', borderRadius: 10,
    color: '#03040D',
    fontFamily: "'Figtree', sans-serif",
    fontWeight: 600, fontSize: 14,
    padding: '11px 26px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', gap: 8,
    transition: 'opacity 0.2s',
  },
  loadingNote: {
    fontSize: 12, color: 'var(--muted)',
  },
  resultWrap: {
    marginTop: 36, paddingTop: 36,
    borderTop: '1px solid var(--border)',
    animation: 'fadeUp 0.5s ease both',
  },
}