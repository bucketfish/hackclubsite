"use client"
import React from 'react'
import styled from '@emotion/styled'
import { Box, Container, Grid, Heading, Link, Text } from 'theme-ui'
import NextLink from 'next/link'
import theme from '@hackclub/theme'
import Icon from '@hackclub/icons'

const Base = styled(Box, { shouldForwardProp: prop => prop !== 'dark' })<{
  dark?: boolean
}>`
  background: ${(props: any) =>
    props.dark
      ? `${theme.colors.darker} radial-gradient(${theme.colors.black} 1px, transparent 1px)`
      : `${theme.colors.snow} url('/pattern.svg') repeat`};
  ${(props: any) =>
    props.dark &&
    `
      background-size: ${theme.space[4]}px ${theme.space[4]}px;
    `} @media print {
    display: none;
  }
`

const Service = ({ href, icon, name = '', ...props }: any) => (
  <Link
    target="_blank"
    rel="noopener me"
    href={href}
    title={`Hack Club on ${name ? name : icon}`}
    {...props}
  >
    <Icon glyph={icon} />
  </Link>
)

const Footer = ({
  dark = false,
  light = false,
  email = 'team@hackclub.com',
  children = undefined,
  ...props
}: any) => (
  <Base
    color={dark ? 'muted' : 'slate'}
    py={[4, 5]}
    dark={dark || !light ? dark : false}
    sx={{ textAlign: 'left' }}
    as="footer"
    {...props}
  >
    <Container px={[3, null, 4]}>
      {children}
      <Grid
        as="article"
        gap={[2, 4]}
        columns={[2, 3, 4]}
        sx={{
          px: 0,
          a: {
            textDecoration: 'none',
            color: 'muted',
            transition: '0.125s color ease-in-out',
            ':hover,:focus': { color: 'slate', textDecoration: 'underline' }
          },
          '> div > a': {
            display: 'block',
            mb: 2
          },
          'h2,p': { color: 'muted' },
          h2: { fontSize: 3 },
          'a,p': { fontSize: 2 }
        }}
      >
        <Box>
          <Heading as="h2" variant="subheadline" mb={3}>
            Hack&nbsp;Club
          </Heading>
          <Link as={NextLink} href="/philosophy">
            Philosophy
          </Link>
          <Link as={NextLink} href="/team">
            Our Team & Board
          </Link>
          <Link as={NextLink} href="/jobs">
            Jobs
          </Link>
          <Link as={NextLink} href="/brand">
            Brand Guide
          </Link>
          <Link as={NextLink} href="/press">
            Press Inquiries
          </Link>
          <Link as={NextLink} href="/philanthropy">
            Donate
          </Link>
          <Link as={NextLink} href="/imprint">
            Imprint
          </Link>
        </Box>
        <Box>
          <Heading as="h2" variant="subheadline" mb={3}>
            Resources
          </Heading>
          <Link href="https://events.hackclub.com/">Community Events</Link>
          <Link href="https://jams.hackclub.com/">Jams</Link>
          <Link href="https://toolbox.hackclub.com/">Toolbox</Link>
          <Link href="https://hackclub.com/map">Clubs Map</Link>
          <Link href="https://hackclub.com/conduct/">Code of Conduct</Link>
          <Link href="https://hackclub.com/privacy/">Privacy & Terms</Link>
        </Box>
        <Box sx={{ gridColumn: ['span 2', 'span 1'] }}>
          <Grid
            columns={[8, 4]}
            gap={2}
            sx={{
              alignItems: 'center',
              ml: -1,
              my: 3,
              maxWidth: [null, 192],
              svg: { fill: 'currentColor', width: 32, height: 32 },
              a: {
                lineHeight: 0,
                mb: 0,
                transition:
                  'transform .125s ease-in-out, color .125s ease-in-out',
                ':hover,:focus': { transform: 'scale(1.125)' }
              },
              placeItems: 'center'
            }}
          >
            <Service
              href="https://slack.hackclub.com"
              icon="slack-fill"
              name="Slack"
              target="_self"
            />
            <Service
              href="https://twitter.com/hackclub"
              icon="twitter"
              name="Twitter"
            />
            <Service
              href="https://github.com/hackclub"
              icon="github"
              name="GitHub"
            />
            <Service
              href="https://figma.com/@hackclub"
              icon="figma-fill"
              name="Figma"
            />
            <Service
              href="https://social.dino.icu/@hackclub"
              icon="mastodon"
              name="Mastodon"
            />
            <Service
              href="https://www.youtube.com/c/HackClubHQ"
              icon="youtube"
              name="YouTube"
            />
            <Service
              href="https://www.instagram.com/starthackclub"
              icon="instagram"
              name="Instagram"
            />
            <Service href={`mailto:${email}`} icon="email-fill" name="Email" />
          </Grid>
          <Text my={2}>
            <Link href="tel:1-855-625-4225">1-855-625-HACK</Link>
            <br />
            <Text as="span" color="muted">
              (call toll-free)
            </Text>
          </Text>
        </Box>
      </Grid>
      <Text as="p" variant="caption" sx={{ mt: 3 }}>
        © {new Date().getFullYear()} Hack&nbsp;Club. 501(c)(3) nonprofit (EIN:
        81-2908499)
      </Text>
    </Container>
  </Base>
)

export default Footer
