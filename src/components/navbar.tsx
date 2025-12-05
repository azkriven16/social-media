import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { Badge, BookOpen, Menu, Sunset, Zap } from "lucide-react";
import React, { Suspense, useState } from "react";
import { Link } from "react-router";
import { ModeToggle } from "./mode-toggle";

const TopMenu = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Posts",
    Dropdown: [
      {
        title: "Create Post",
        description: "Find answers and guidance in one place",
        icon: <Zap className="size-5 shrink-0" />,
        href: "/new-post",
      },
      {
        title: "View Posts",
        description: "Support and tips for your professional journey",
        icon: <Sunset className="size-5 shrink-0" />,
        href: "/career-resources",
      },
    ],
  },
  {
    name: "Communities",
    Dropdown: [
      {
        title: "Create Community",
        description: "Find answers and guidance in one place",
        icon: <Zap className="size-5 shrink-0" />,
        href: "/new-community",
      },
      {
        title: "View Communities",
        description: "Support and tips for your professional journey",
        icon: <Sunset className="size-5 shrink-0" />,
        href: "/communities",
      },
    ],
  },
  {
    name: "New Post",
    href: "/new-post",
  },
];

export const Logo = () => {
  return (
    <Link to="/" className="flex items-center justify-center space-x-3 py-2">
      <div className="relative size-10 aspect-square"></div>
      <h1 className="text-lg font-bold hidden sm:flex items-center gap-2 font-worksans">
        forum.game
      </h1>
    </Link>
  );
};

export function Navbar() {
  const { signInWithGitHub, signOut, user } = useAuth();

  const displayName = user?.user_metadata.user_name || user?.email;

  return (
    <header
      className={cn(
        "w-full border-border/40 sticky top-0 z-50 transition-all duration-300 bg-secondary border-b"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="hidden justify-between lg:flex">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Logo />
            </div>
          </div>
          <div className="items-center flex gap-2">
            <div className="flex items-center">
              <NavigationMenu className="relative z-100">
                <NavigationMenuList className="gap-2">
                  {TopMenu.map((menu, idx) =>
                    menu.Dropdown ? (
                      <NavigationMenuItem key={idx}>
                        <NavigationMenuTrigger className="bg-transparent px-4 py-2 font-franktion">
                          {menu.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="z-100">
                          {menu.name === "Getting Started" ? (
                            <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                              <li className="row-span-3">
                                <NavigationMenuLink asChild>
                                  <Link
                                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-linear-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                    to="/"
                                  >
                                    <Badge className="h-6 w-6" />
                                    <div className="mb-2 mt-4 text-lg font-medium">
                                      shadcn/ui
                                    </div>
                                    <p className="text-sm leading-tight text-muted-foreground">
                                      Beautifully designed components that you
                                      can copy and paste into your apps.
                                      Accessible. Customizable. Open Source.
                                    </p>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                              {menu.Dropdown.map((item, idx) => (
                                <ListItem
                                  key={idx}
                                  href={item.href}
                                  title={item.title}
                                >
                                  {item.description}
                                </ListItem>
                              ))}
                            </ul>
                          ) : (
                            <ul className="w-80 p-4 space-y-2">
                              {menu.Dropdown.map((item, index) => (
                                <li key={index} className="group">
                                  <NavigationMenuLink asChild>
                                    <Link
                                      className={cn(
                                        "flex flex-row select-none gap-4 rounded-md p-3 leading-none no-underline outline-hidden transition-colors hover:bg-accent"
                                      )}
                                      to={item.href}
                                    >
                                      <span className="transition-colors group-hover:text-primary text-muted-foreground">
                                        {item.icon}
                                      </span>
                                      <div className="space-y-1">
                                        <div className="text-sm font-semibold">
                                          {item.title}
                                        </div>
                                        <p className="text-sm leading-snug text-muted-foreground">
                                          {item.description}
                                        </p>
                                      </div>
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ) : (
                      <NavigationMenuItem key={idx}>
                        <Link
                          className={cn(
                            navigationMenuTriggerStyle(),
                            "bg-transparent px-4 py-2 font-franktion"
                          )}
                          to={menu.href}
                        >
                          {menu.name}
                        </Link>
                      </NavigationMenuItem>
                    )
                  )}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
            <div className="flex items-center gap-4">
              <ModeToggle />
              <div className="flex gap-3">
                {user ? (
                  <div className="flex gap-5 items-center">
                    {user.user_metadata.avatar_url && (
                      <img
                        src={user.user_metadata.avatar_url}
                        alt="User avatar"
                        className="rounded-full size-10"
                      />
                    )}
                    <span>{displayName}</span>
                    <Button onClick={signOut}>Sign Out</Button>
                  </div>
                ) : (
                  <Button onClick={signInWithGitHub}>Get Started</Button>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo />
            </div>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false); // Close the sheet when any link is clicked
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <div className="flex gap-4 items-center">
        <Suspense>
          <ModeToggle />
        </Suspense>
        <SheetTrigger asChild>
          <Button variant={"outline"} size={"icon"} className="h-10 w-10">
            <Menu className="size-4" />
          </Button>
        </SheetTrigger>
      </div>

      <SheetContent
        side="bottom"
        className="pb-6 overflow-y-auto max-h-[calc(100vh-20vh)] px-6"
      >
        <SheetHeader className="pb-4 border-b">
          <SheetTitle className="text-left">
            <Logo />
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col py-2">
          {TopMenu.map((menu, idx) =>
            menu.Dropdown ? (
              <Accordion key={idx} type="single" collapsible className="w-full">
                <AccordionItem
                  value={menu.name}
                  className="border-b border-border/40"
                >
                  <AccordionTrigger className="py-4 font-medium hover:no-underline text-base">
                    {menu.name}
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4">
                    <div className="flex flex-col space-y-3">
                      {menu.Dropdown.map((item, index) => (
                        <Link
                          key={index}
                          to={item.href}
                          onClick={handleLinkClick} // Close sheet
                          className={cn(
                            "flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-accent hover:text-accent-foreground"
                          )}
                        >
                          <div className="shrink-0 text-primary">
                            {item.icon}
                          </div>
                          <div className="space-y-1">
                            <div className="font-medium text-sm">
                              {item.title}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : (
              <Link
                key={idx}
                to={menu.href}
                onClick={handleLinkClick} // Close sheet
                className="py-4 px-1 font-medium text-base border-b border-border/40 flex items-center transition-colors hover:text-primary"
              >
                {menu.name}
              </Link>
            )
          )}
        </div>

        <div className="border-t border-border/40 pt-6">
          <div className="flex flex-col gap-3">
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className={buttonVariants({
                variant: "default",
                className: "w-full",
              })}
            >
              Get Started
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
