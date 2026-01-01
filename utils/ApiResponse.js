export const ApiResponse = {
    success(res, data = null, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            message,
            data
        });
    },

    error(res, message = 'Error', statusCode = 500, errors = null) {
        return res.status(statusCode).json({
            success: false,
            message,
            errors
        });
    },

    created(res, data = null, message = 'Created successfully') {
        return res.status(201).json({
            success: true,
            message,
            data
        });
    },

    noContent(res) {
        return res.status(204).send();
    },

    paginated(res, data = [], pagination = {}, message = 'Success') {
        return res.status(200).json({
            success: true,
            message,
            data,
            pagination
        });
    }
};
