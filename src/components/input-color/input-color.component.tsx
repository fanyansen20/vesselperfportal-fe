import { useEffect, useRef, useState } from 'react'
import { IInputColorProps } from './input-color.interface'
import { useField } from 'formik'
import { SketchPicker } from 'react-color'
import { FormInput } from 'loglines-component'
// import { hexToRgba, normalizeToRgba } from 'common/common.service'

const InputColor = ({
    parentClassName,
    chartThemeDetail,
    actionName,
    index,
    ...formInputProps
}: IInputColorProps) => {
    const [field, _meta, helpers] = useField(formInputProps.name)
    const [showPicker, setShowPicker] = useState(false)

    // Ketika user pilih dari ChromePicker
    const handlePickerChange = (color: any) => {
        const { r, g, b, a } = color.rgb

        const rgba = `rgba(${r}, ${g}, ${b}, ${a ?? 1})`
        const rgbOnly = `${r}, ${g}, ${b}`
        helpers.setValue(rgba)
        formInputProps.form.setFieldValue(`tempColors.${index}`, rgbOnly)
    }

    const pickerRef = useRef<HTMLDivElement | null>(null)

    // Close picker when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                pickerRef.current &&
                !pickerRef.current.contains(e.target as Node)
            ) {
                setShowPicker(false)
            }
        }

        if (showPicker) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [showPicker])

    return (
        <div className={`flex flex-col gap-2 ${parentClassName}`}>
            {/* Row input + preview */}
            <div className="flex flex-row gap-2.5 items-center justify-center mb-[10px]">
                <div
                    onClick={() => {
                        if (chartThemeDetail?.tag !== 'default') {
                            setShowPicker(!showPicker)
                        }
                    }}
                    style={{ backgroundColor: field.value }}
                    className="cursor-pointer !min-w-[40px] 3k:!min-w-[50px] h-[40px] 3k:!h-[50px] rounded border border-[--yansen-gray-v2]"
                ></div>

                <FormInput
                    {...formInputProps}
                    name={`tempColors.${index}`}
                    value={field.value}
                    parentDivClassName="w-full !mb-0"
                    readOnly
                    className="cursor-pointer select-none"
                    onClick={() => setShowPicker(true)}
                    onFocus={() => setShowPicker(true)}
                    readonly={true}
                    disabled={chartThemeDetail?.tag === 'default'}
                />
            </div>

            {/* Color Picker */}
            {showPicker && (
                <div ref={pickerRef} className="absolute z-50">
                    <SketchPicker
                        color={field.value}
                        onChange={handlePickerChange}
                        disableAlpha
                    />
                </div>
            )}
        </div>
    )
}

export default InputColor
