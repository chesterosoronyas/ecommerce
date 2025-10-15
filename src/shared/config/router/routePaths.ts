export const AppRoutes={
    HOME:'home',
    LOGIN:'login',
} as const;

type AppRoutes=(typeof AppRoutes)[keyof typeof AppRoutes];

// eslint-disable-next-line react-refresh/only-export-components
export const routePaths:Record<AppRoutes,string>={
    [AppRoutes.HOME]:'/',
    [AppRoutes.LOGIN]:'/login',
};
