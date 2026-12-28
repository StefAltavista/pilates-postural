"use client";

import { type MouseEvent, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { AppContainer } from "@/components/common/AppContainer";
import { OptimizedImage } from "@/components/common/OptimizedImage";
import { siteConfig } from "@/seo/site.config";
import { publicNavigation } from "./navigation";

function isActiveRoute(href: string, pathname: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicHeader() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const renderNavigationItem = (item: (typeof publicNavigation)[number]) => {
    const isActive = isActiveRoute(item.href, pathname);

    return (
      <Typography component="span" key={item.href} variant="subtitle2">
        <Box
          component={Link}
          href={item.href}
          aria-current={isActive ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
          sx={{
            color: "surfaceAlt.light",
            display: "inline-flex",
            pb: 0.5,
            position: "relative",
            textDecoration: "none",
            "&::after": {
              bgcolor: "currentColor",
              bottom: 0,
              content: '""',
              height: 0.01,
              left: 0,
              position: "absolute",
              right: 0,
              transform: isActive ? "scaleX(1)" : "scaleX(0)",
              transformOrigin: "left center",
              transition: "transform 220ms ease",
            },
            "&:hover::after, &:focus-visible::after": {
              transform: "scaleX(1)",
            },
            "&:focus-visible": {
              borderRadius: 0.5,
              outline: "2px solid currentColor",
              outlineOffset: 4,
            },
          }}
        >
          {item.label}
        </Box>
      </Typography>
    );
  };

  return (
    <Box
      component="header"
      sx={{
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "rgba(238, 250, 249, 0.24)",
        color: "surfaceAlt.light",
      }}
    >
      <AppContainer>
        <Box
          sx={{
            alignItems: "center",
            display: "flex",
            justifyContent: { xs: "flex-start", md: "center" },
            minHeight: { xs: 88, sm: 96, md: "auto" },
            position: "relative",
            py: { xs: 1.5, sm: 2, md: 3.25 },
            textAlign: { xs: "left", md: "center" },
          }}
        >
          <Box
            sx={{
              color: "surfaceAlt.light",
              maxWidth: {
                xs: "calc(100% - 112px)",
                sm: "calc(100% - 132px)",
                md: "none",
              },
            }}
          >
            <Typography
              component="div"
              sx={{
                color: "surfaceAlt.light",
                fontSize: { xs: "1.4rem", sm: "1.55rem", md: "2rem" },
                fontWeight: 400,
                lineHeight: 1.15,
              }}
              variant="h5"
            >
              <Link href="/" className="text-inherit no-underline">
                {siteConfig.siteName}
              </Link>
            </Typography>
            <Typography
              // sx={{ color: "surfaceAlt.light" }}
              variant="caption"
              sx={{
                color: "surfaceAlt.light",
                display: "block",
                fontSize: { xs: "0.9rem", sm: "0.9rem", md: "1.3rem" },
                lineHeight: 1.25,
                mt: { xs: 0.5, md: 0 },
                opacity: { xs: 0.88, md: 1 },
              }}
            >
              Pilates, Gyrotonic e massaggi a Rapallo
            </Typography>
          </Box>
          <IconButton
            aria-controls="mobile-primary-navigation"
            aria-expanded={menuOpen}
            aria-label="Apri menu"
            onClick={() => setMenuOpen(true)}
            sx={{
              border: 1,
              borderColor: "currentColor",
              borderRadius: 5,
              color: "surfaceAlt.light",
              display: { xs: "inline-flex", md: "none" },
              height: 35,
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 35,
              "&:focus-visible": {
                outline: "2px solid currentColor",
                outlineOffset: 4,
              },
            }}
          >
            <Box
              aria-hidden
              component="span"
              sx={{
                display: "grid",
                gap: "4px",
                width: 15,
              }}
            >
              <Box
                component="span"
                sx={{
                  bgcolor: "currentColor",
                  borderRadius: 999,
                  height: 1.5,
                  width: "100%",
                }}
              />
              <Box
                component="span"
                sx={{
                  bgcolor: "currentColor",
                  borderRadius: 999,
                  height: 1.5,
                  width: "100%",
                }}
              />
              <Box
                component="span"
                sx={{
                  bgcolor: "currentColor",
                  borderRadius: 999,
                  height: 1.5,
                  width: "100%",
                }}
              />
            </Box>
          </IconButton>
        </Box>

        <Box
          component="nav"
          aria-label="Navigazione principale"
          sx={{
            borderTop: 1,
            borderColor: "rgba(238, 250, 249, 0.24)",
            color: "surfaceAlt.light",
            display: { xs: "none", md: "flex" },
            flexWrap: "wrap",
            gap: { xs: 2, sm: 3 },
            justifyContent: "center",
            py: { xs: 1.25, sm: 1.5 },
          }}
        >
          {publicNavigation.map(renderNavigationItem)}
        </Box>
      </AppContainer>
      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        transitionDuration={300}
        slotProps={{
          paper: {
            id: "mobile-primary-navigation",
            role: "dialog",
            "aria-modal": true,
            "aria-label": "Menu di navigazione",
            onClick: (event: MouseEvent<HTMLDivElement>) => {
              if (!(event.target as Element).closest("a, button")) setMenuOpen(false);
            },
            sx: {
              bgcolor: "background.paper",
              color: "surfaceAlt.light",
              display: "flex",
              flexDirection: "column",
              height: "100dvh",
              maxWidth: "100vw",
              width: "100vw",
            },
          },
        }}
      >
        <IconButton
          aria-label="Chiudi menu"
          onClick={() => setMenuOpen(false)}
          sx={{
            border: 1,
            borderColor: "currentColor",
            color: "surfaceAlt.light",
            height: 44,
            position: "absolute",
            right: { xs: 24, sm: 32 },
            top: { xs: 24, sm: 32 },
            width: 44,
            zIndex: 1,
          }}
        >
          <Box component="span" aria-hidden sx={{ fontSize: "1.5rem", lineHeight: 1 }}>
            ×
          </Box>
        </IconButton>
        <Box
          component={Link}
          href="/"
          aria-label={`${siteConfig.siteName}, torna alla home`}
          onClick={() => setMenuOpen(false)}
          sx={{
            alignSelf: "center",
            display: "block",
            flexShrink: 0,
            height: 105,
            mt: 3,
            position: "relative",
            width: 150,
            "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 5 },
          }}
        >
          <OptimizedImage
            src="/images/logo_official.png"
            alt={siteConfig.siteName}
            fill
            sizes="150px"
            style={{ filter: "brightness(0) invert(1)", objectFit: "contain" }}
          />
        </Box>
        <Box
          component="nav"
          aria-label="Navigazione principale mobile"
          sx={{
            alignItems: "center",
            display: "flex",
            flex: 1,
            justifyContent: "center",
            minHeight: "max-content",
            px: 3,
            pb: 6,
            pt: 4,
          }}
        >
          <Box
            sx={{
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              gap: { xs: 3, sm: 3.5 },
              textAlign: "center",
            }}
          >
            {publicNavigation.map((item) => (
              <Box
                component={Link}
                key={item.href}
                href={item.href}
                aria-current={isActiveRoute(item.href, pathname) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                sx={{
                  color: "inherit",
                  fontSize: { xs: "calc(1.5rem + 2px)", sm: "calc(1.75rem + 2px)" },
                  lineHeight: 1.2,
                  textDecoration: "none",
                  textUnderlineOffset: "0.25em",
                  "&:hover, &:focus-visible": { textDecoration: "underline" },
                  "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 5 },
                }}
              >
                {item.label}
              </Box>
            ))}
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
