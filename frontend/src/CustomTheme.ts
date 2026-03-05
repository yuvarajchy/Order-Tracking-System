import { createTheme, ThemeOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
    interface Theme {
        customTable: {
            fontSize: {
                lg: string;
                sm: string;
                md: string;
            };
        };
    }
    interface ThemeOptions {
        customTable?: {
            fontSize?: {
                lg?: string;
                sm?: string;
                md?: string;
            };
        };
    }
}

export const CustomTheme = createTheme({
    typography: {
        fontSize: 11,
        // fontFamily: `"Inter", "Google Sans", Roboto, Helvetica, Arial, sans-serif, Noto Sans Devanagari, Segoe UI`,
        fontFamily: `"Roboto", sans-serif`,

    },
    customTable: {
        fontSize: {
            lg: '16px',
            sm: '12px',
            md: '14px',
        },
    },
    components: {
        MuiTypography: {
            styleOverrides: {
                root: {
                    color: "#464646",
                },
                h1: { color: "#2b5188" },
                h2: { color: "#2b5188" },
                h3: { color: "#2b5188" },
                h4: { color: "#2b5188" },
                h5: { color: "#2b5188" },
                h6: { color: "#2b5188" },
            },
        },
        MuiListItemText: {
            styleOverrides: {
                primary: {
                    color: '#464646',
                },
                secondary: {
                    color: '#464646',
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    backgroundColor: '#d4e2ff',
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                size: 'small',
            },
            styleOverrides: {
                root: {
                    padding: '0',
                },
            },
        },
        MuiFormControl: {
            styleOverrides: {
                root: {
                    padding: '0 8px',
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    padding: '0',
                },
            },
        },
        MuiInputBase: {
            styleOverrides: {
                root: {
                    // padding: '0 8px',
                },
                input: {
                    fontSize: '10px',
                },
            },
        },
        MuiAutocomplete: {
            styleOverrides: {
                popupIndicator: {
                    padding: '2px !important',
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    // default border
                    // '& .MuiOutlinedInput-notchedOutline': {
                    //     borderColor: '#d4e2ff',
                    // },

                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d4e2ff',
                    },

                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#1976d2',
                        borderWidth: '1px',
                    },

                    '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d32f2f',
                    },
                },
            },
        },

        MuiFilledInput: {
            styleOverrides: {
                root: {
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,

                    '&::before': {
                        borderBottom: 'none', // remove default underline
                    },
                    '&:hover:not(.Mui-disabled, .Mui-error):before': {
                        borderBottom: 'none', // <- This removes the rule you mentioned
                    },

                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderBottom: '2px solid #1976d2',
                        transform: 'scaleX(0)',
                        transformOrigin: 'center',
                        transition: 'transform 200ms ease-out',
                    },

                    '&:hover:not(.Mui-disabled, .Mui-error)::after': {
                        transform: 'scaleX(1)',
                    },

                    '&.Mui-focused::after': {
                        transform: 'scaleX(1)',
                    },
                },
            },
        },
        MuiInput: {
            styleOverrides: {
                root: {
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: 0,

                    '&:hover:not(.Mui-disabled, .Mui-error):before': {
                        borderBottom: 'none', // <- This removes the rule you mentioned
                    },

                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderBottom: '2px solid #1976d2', // custom underline
                        transform: 'scaleX(0)', // hidden initially
                        transformOrigin: 'center',
                        transition: 'transform 200ms ease-out',
                    },

                    '&:hover:not(.Mui-disabled, .Mui-error)::after': {
                        transform: 'scaleX(1)',
                    },

                    '&.Mui-focused::after': {
                        transform: 'scaleX(1)',
                    },
                },
            },
        },
        MuiTabs: {
            styleOverrides: {
                indicator: {
                    backgroundColor: '#FFF',
                },
                root: {
                    minHeight: 28,
                },
            },
        },

        MuiTab: {
            styleOverrides: {
                root: {
                    minHeight: 28,
                    paddingTop: 4,
                    paddingBottom: 4,
                    paddingLeft: 12,
                    paddingRight: 12,
                    lineHeight: 1.2,
                    textTransform: 'none',
                    fontWeight: 500,
                    backgroundColor: 'transparent',
                },
            },
        },


        MuiButton: {
            styleOverrides: {
                root: {
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    fontSize: '8px',
                    boxShadow: 'none',
                },
            },
        },
        MuiGrid: {
            styleOverrides: {
                // root: {
                //     padding: 0,
                //     margin: 0
                // },
                // item: {
                //     // padding: '0 20px',
                //     // paddingLeft: '0px !important',
                // },
            }
        },
        MuiCssBaseline: {
            styleOverrides: {
                'html, body': {
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#c1c1c1 transparent',

                    '&::-webkit-scrollbar': {
                        width: '4px',
                        height: '4px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: '#d4e2ff',
                        borderRadius: '8px',
                    },
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                head: {
                    background: '#dfebf8 !important',
                },
                root: {
                    '&:nth-of-type(even)': {
                        backgroundColor: '#F7F7F7',
                    },
                },
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: 'none',
                },
                head: {
                    paddingTop: '12px',
                    paddingBottom: '12px',
                    fontSize: '12.6px',
                    color: '#464646',
                    letterSpacing: '0.5px',
                    fontWeight: 'semibold',
                },
                body: {
                    whiteSpace: 'nowrap',
                    fontSize: '11.4px',
                    borderBottom: 'none',
                    padding: '11px 16px',
                    color: '#464646'
                }
            },
        },

        MuiTableContainer: {
            styleOverrides: {
                root: {
                    boxShadow: 'none !important',
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    '&.MuiPickersToolbarButton-root, &.MuiIconButton-root': {
                        padding: '4px',
                    },
                },
            },
        },
    },
});
