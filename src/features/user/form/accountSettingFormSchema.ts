import { z } from 'zod'

export const accountSettingFormSchema = z.object({
    oldPassword: z
        .string({
            required_error: 'Please insert old password!',
            invalid_type_error: 'Please insert old password!',
        })
        .min(2, '최소 2글자'),
    newPassword: z
        .string({
            required_error: 'Please insert new password!',
            invalid_type_error: 'Please insert new password!',
        })
        .min(2, '최소 2글자'),
    newPasswordConfirm: z
        .string({
            required_error: 'Please insert new repeat password!',
            invalid_type_error: 'Please insert new repeat password!',
        })
        .min(2, '최소 2글자'),
})
